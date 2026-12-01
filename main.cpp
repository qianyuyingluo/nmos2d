#include "device/device.h"
#include "device/config.h"
#include "batch/pilot.h"
#include "results/fields.h"
#include "results/metrics.h"
#include "solver/poisson.h"
#include "solver/sweep.h"
#include "solver/worker_budget.h"

#include <algorithm>
#include <charconv>
#include <chrono>
#include <filesystem>
#include <fstream>
#include <future>
#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <string>
#include <thread>
#include <utility>

int saveElectrostaticExample(const DeviceMesh& mesh, const MOSFET& device) {
    // 静电示例：栅极采用指定电压，其余接触为 0 V，体电荷密度为零。
    PoissonBoundary boundary;
    boundary.gate = device.electrostaticGate;
    const std::vector<double> rho(mesh.cells.size(), 0.0);
    const auto potential = solvePoisson(mesh, rho, device.epsSi, device.epsOx, boundary);

    std::ofstream csv("output/potential.csv");
    csv << "row,col,x_left_um,x_right_um,y_top_um,y_bottom_um,x_um,y_um,potential_V\n";
    csv << std::setprecision(16);

    // 每行保存一个格子的边界、中心和电势。写 CSV 时坐标换回微米。
    const std::size_t columns = mesh.x.size() - 1;
    for (std::size_t row = 0; row + 1 < mesh.y.size(); ++row) {
        for (std::size_t col = 0; col < columns; ++col) {
            const double left = mesh.x[col] * 1e6;
            const double right = mesh.x[col + 1] * 1e6;
            const double top = mesh.y[row] * 1e6;
            const double bottom = mesh.y[row + 1] * 1e6;
            csv << row << ',' << col << ',' << left << ',' << right << ','
                << top << ',' << bottom << ',' << (left + right) / 2.0 << ','
                << (top + bottom) / 2.0 << ',' << potential[row * columns + col] << '\n';
        }
    }
    csv.close();
    if (!csv) {
        std::cerr << "Could not write output/potential.csv\n";
        return 1;
    }
    std::cout << "Saved output/potential.csv (" << mesh.cells.size() << " cells)\n";
    return 0;
}

int main(int argc, char* argv[]) {
    constexpr auto usage = "Usage: mesh_demo --stdin-config [--point | --transfer | --output-curve | --pilot] "
                           "[--fields] [--workers N | --serial]";
    const auto start = std::chrono::steady_clock::now();
    try {
        MOSFET device{};

        std::string mode = "--report";
        bool pilotFields = false, stdinConfig = false;
        int requestedWorkers = 0;
        auto setWorkers = [&](const std::string& value) {
            if (requestedWorkers) throw std::invalid_argument("Specify the worker count once.");
            const char* end = value.data() + value.size();
            const auto parsed = std::from_chars(value.data(), end, requestedWorkers);
            if (parsed.ec != std::errc{} || parsed.ptr != end || requestedWorkers < 1) {
                throw std::invalid_argument("Worker count must be a positive integer.");
            }
        };
        for (int i = 1; i < argc; ++i) {
            const std::string arg = argv[i];
            if (arg == "--help") {
                std::cout << usage << '\n';
                return 0;
            } else if (arg == "--stdin-config") stdinConfig = true;
            else if (arg == "--pilot" || arg == "--point" || arg == "--transfer" || arg == "--output-curve") {
                if (mode != "--report") throw std::invalid_argument(usage);
                mode = arg;
            }
            else if (arg == "--fields") pilotFields = true;
            else if (arg == "--serial") setWorkers("1");
            else if (arg == "--workers" && i + 1 < argc) setWorkers(argv[++i]);
            else throw std::invalid_argument(usage);
        }
        if (!stdinConfig || (pilotFields && mode != "--pilot" && mode != "--point"))
            throw std::invalid_argument(usage);
        readDeviceConfig(std::cin, device, mode);
        const auto available = std::thread::hardware_concurrency();
        int workers = requestedWorkers ? requestedWorkers : 1;
        if (available && available < static_cast<unsigned>(workers)) workers = static_cast<int>(available);
        std::cout << "Simulation worker limit: " << workers << std::endl;
        const DeviceMesh mesh = buildMesh(device);
        std::filesystem::create_directories("output");
        if (mode == "--pilot") {
            return runPilot(mesh, device, workers, pilotFields);
        }
        if (mode == "--point") {
            const auto point = solveDc(mesh, device, device.Vgs_on, device.Vds_on);
            if (pilotFields) saveFields("output/fields.csv", mesh, point);
            std::ofstream csv("output/point.csv");
            csv << "Vgs_V,Vds_V,Id_A,Is_A,Ib_A,Qg_C\n" << std::setprecision(17)
                << point.vgs << ',' << point.vds << ',' << point.drainCurrentA << ','
                << point.sourceCurrentA << ',' << point.bodyCurrentA << ',' << point.gateChargeC << '\n';
            csv.close();
            if (!csv) throw std::runtime_error("Could not write output/point.csv");
            return 0;
        }
        if (mode == "--transfer" || mode == "--output-curve") {
            const auto equilibrium = solveDc(mesh, device, 0, 0);
            if (mode == "--transfer") {
                saveTransferSweep(mesh, device, equilibrium, device.Vds_transfer, "output/transfer_iv.csv");
            } else {
                WorkerBudget budget(workers);
                saveOutputSweep(mesh, device, equilibrium, budget);
            }
            return 0;
        }
        if (saveElectrostaticExample(mesh, device) != 0) {
            return 1;
        }

        const DcResult equilibrium = solveDc(mesh, device, 0, 0);
        const MetricSettings metrics{device.highVds, device.differenceStep};
        WorkerBudget budget(workers);

        // 四条输出曲线、两条转移曲线和一组开关态计算共享平衡初值。
        auto outputTask = budget.submit([&] {
            saveOutputSweep(mesh, device, equilibrium, budget);
        });
        auto transferTask = budget.submit([&] {
            return saveTransferSweep(mesh, device, equilibrium, device.Vds_transfer,
                                     "output/transfer_iv.csv");
        });
        auto highTransferTask = budget.submit([&] {
            return saveTransferSweep(mesh, device, equilibrium, metrics.highVds,
                                     "output/transfer_high_vds.csv");
        });
        auto fieldsTask = budget.submit([&] {
            auto off = solveDc(mesh, device, device.Vgs_off, device.Vds_off, &equilibrium);
            auto on = solveDc(mesh, device, device.Vgs_on, device.Vds_on, &off);
            saveFields("output/fields_off.csv", mesh, off);
            saveFields("output/fields_on.csv", mesh, on);
            return std::make_pair(std::move(off), std::move(on));
        });

        const auto [off, on] = fieldsTask.get();
        std::cout << "Saved fields_off.csv and fields_on.csv" << std::endl;
        // 导通点一出来就计算小信号指标，此时转移曲线和输出曲线仍可并行。
        const auto signal = solveSmallSignal(mesh, device, on, metrics, budget);
        outputTask.get();
        const auto transfer = transferTask.get();
        const auto highTransfer = highTransferTask.get();
        std::cout << "Saved output_iv.csv, transfer_iv.csv and transfer_high_vds.csv\n";
        saveMetrics(device, off, on, transfer, highTransfer, metrics, signal);
        std::cout << "Saved metrics.csv and gm_id.csv\n";
        std::cout << std::scientific << "Drain current: off " << off.drainCurrentA
                  << " A, on " << on.drainCurrentA << " A\n";
        const std::chrono::duration<double> total = std::chrono::steady_clock::now() - start;
        std::cout << (workers == 1 ? "Serial" : "Parallel") << " total simulation: "
                  << std::fixed << std::setprecision(2) << total.count() << " s\n";
        return 0;
    } catch (const std::exception& error) {
        std::cerr << error.what() << '\n';
        return 1;
    }
}
