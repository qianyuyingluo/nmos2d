#pragma once

#include "dc_solver.h"
class WorkerBudget;
std::vector<double> voltageSteps(double start, double end, double step);

struct TransferPoint {
    double vgs;
    double drainCurrentA;
};

void saveOutputSweep(const DeviceMesh& mesh, const MOSFET& device, const DcResult& equilibrium,
                     bool parallel = false);
void saveOutputSweep(const DeviceMesh& mesh, const MOSFET& device, const DcResult& equilibrium,
                     WorkerBudget& budget);
std::vector<TransferPoint> saveTransferSweep(const DeviceMesh& mesh, const MOSFET& device,
                                              const DcResult& equilibrium, double vds,
                                              const char* path);
