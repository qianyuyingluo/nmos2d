#pragma once

#include "../NMOS.h"
#include <cmath>
#include <istream>
#include <map>
#include <sstream>
#include <set>
#include <stdexcept>

// The Python adapter sends named numeric settings, one per line, via stdin.
inline void readDeviceConfig(std::istream& input, MOSFET& device, const std::string& mode) {
    static const std::map<std::string, double MOSFET::*> scalars{
        {"gate_length_um", &MOSFET::Lg},
        {"width_um", &MOSFET::W},
        {"oxide_thickness_nm", &MOSFET::tox},
        {"silicon_depth_um", &MOSFET::SiD},
        {"source_length_um", &MOSFET::Ls},
        {"drain_length_um", &MOSFET::Ld},
        {"source_junction_depth_um", &MOSFET::xjs},
        {"drain_junction_depth_um", &MOSFET::xjd},
        {"substrate_doping_cm3", &MOSFET::NA},
        {"source_doping_cm3", &MOSFET::NDs},
        {"drain_doping_cm3", &MOSFET::NDd},
        {"silicon_permittivity", &MOSFET::epsSi},
        {"oxide_permittivity", &MOSFET::epsOx},
        {"intrinsic_density_cm3", &MOSFET::ni},
        {"electron_mobility_cm2_vs", &MOSFET::mu_n},
        {"hole_mobility_cm2_vs", &MOSFET::mu_p},
        {"temperature_k", &MOSFET::T},
        {"flat_band_v", &MOSFET::VFB},
        {"gate_work_function_ev", &MOSFET::phiM},
        {"off_vgs_v", &MOSFET::Vgs_off},
        {"off_vds_v", &MOSFET::Vds_off},
        {"on_vgs_v", &MOSFET::Vgs_on},
        {"on_vds_v", &MOSFET::Vds_on},
        {"vds_start_v", &MOSFET::VdsFrom},
        {"vds_stop_v", &MOSFET::VdsTo},
        {"vds_step_v", &MOSFET::VdsStep},
        {"vgs_start_v", &MOSFET::VgsFrom},
        {"vgs_stop_v", &MOSFET::VgsTo},
        {"vgs_step_v", &MOSFET::VgsStep},
        {"transfer_vds_v", &MOSFET::Vds_transfer},
        {"high_vds_v", &MOSFET::highVds},
        {"difference_step_v", &MOSFET::differenceStep},
        {"threshold_current_a", &MOSFET::thresholdCurrent},
        {"electrostatic_gate_v", &MOSFET::electrostaticGate},
        {"surface_refinement_um", &MOSFET::surfaceMeshDepthUm},
    };
    static const std::map<std::string, int MOSFET::*> integers{
        {"nx", &MOSFET::Nx}, {"ny_si", &MOSFET::NySi}, {"ny_ox", &MOSFET::NyOx}
    };
    std::set<std::string> supplied;
    std::string line;
    while (std::getline(input, line)) {
        std::istringstream row(line);
        std::string key;
        if (!(row >> key)) continue;
        if (!supplied.insert(key).second) throw std::invalid_argument("Duplicate setting: " + key);
        if (key == "gate_voltages_v") {
            device.Vgs_list.clear();
            double gate;
            while (row >> gate) device.Vgs_list.push_back(gate);
            if (!row.eof() || device.Vgs_list.empty()) throw std::invalid_argument(key);
            continue;
        }
        if (auto field = scalars.find(key); field != scalars.end()) {
            double value;
            if (!(row >> value) || !std::isfinite(value)) throw std::invalid_argument(key);
            device.*field->second = value;
            if (key == "gate_work_function_ev") device.useVFB = false;
        } else if (auto field = integers.find(key); field != integers.end()) {
            int value;
            if (!(row >> value) || value < 1) throw std::invalid_argument(key);
            device.*field->second = value;
        } else {
            throw std::invalid_argument("Unknown setting: " + key);
        }
        std::string excess;
        if (row >> excess) throw std::invalid_argument(key);
    }
    auto require = [&](std::initializer_list<const char*> keys) {
        for (auto key : keys) {
            if (!supplied.count(key)) throw std::invalid_argument(std::string("Missing setting: ") + key);
        }
    };
    require({"gate_length_um", "width_um", "oxide_thickness_nm", "silicon_depth_um",
             "source_length_um", "drain_length_um", "source_junction_depth_um", "drain_junction_depth_um",
             "substrate_doping_cm3", "source_doping_cm3", "drain_doping_cm3", "silicon_permittivity",
             "oxide_permittivity", "intrinsic_density_cm3", "electron_mobility_cm2_vs",
             "hole_mobility_cm2_vs", "temperature_k", "nx", "ny_si", "ny_ox", "surface_refinement_um"});
    if (supplied.count("flat_band_v") + supplied.count("gate_work_function_ev") != 1)
        throw std::invalid_argument("Specify exactly one of flat_band_v and gate_work_function_ev.");
    device.useVFB = supplied.count("flat_band_v") != 0;
    const bool metrics = mode == "--pilot" || mode == "--report";
    if (mode == "--point" || metrics) require({"on_vgs_v", "on_vds_v"});
    if (mode == "--transfer" || metrics) require({"vgs_start_v", "vgs_stop_v", "vgs_step_v", "transfer_vds_v"});
    if (mode == "--output-curve" || metrics) require({"vds_start_v", "vds_stop_v", "vds_step_v"});
    if (mode == "--output-curve" || mode == "--report") require({"gate_voltages_v"});
    if (mode == "--report") require({"electrostatic_gate_v"});
    if (metrics) {
        require({"off_vgs_v", "off_vds_v", "high_vds_v", "difference_step_v", "threshold_current_a"});
        if (!(device.differenceStep > 0 && device.thresholdCurrent > 0 && device.Vds_transfer > 0 &&
              device.highVds > device.Vds_transfer && device.highVds > device.differenceStep))
            throw std::invalid_argument("Check low/high drain bias, difference_step_v and threshold_current_a.");
    }
    device.SiL = device.Ls + device.Lg + device.Ld;
}
