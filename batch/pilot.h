#pragma once

#include "../device/device.h"

int runPilot(const DeviceMesh& mesh, const MOSFET& device, int workers = 1, bool fields = false);
