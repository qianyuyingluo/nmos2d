cmake_minimum_required(VERSION 3.15)
project(nmos2d LANGUAGES CXX)
find_package(Threads REQUIRED)
add_executable(mesh_demo main.cpp device/device.cpp grid/grid.cpp batch/pilot.cpp
  solver/dc_solver.cpp solver/poisson.cpp solver/transport.cpp solver/sweep.cpp
  results/fields.cpp results/metrics.cpp)
target_compile_features(mesh_demo PRIVATE cxx_std_17)
target_link_libraries(mesh_demo PRIVATE Threads::Threads)
if(MINGW)
  target_link_options(mesh_demo PRIVATE -static)
elseif(MSVC)
  target_compile_options(mesh_demo PRIVATE /utf-8)
  set_property(TARGET mesh_demo PROPERTY MSVC_RUNTIME_LIBRARY "MultiThreaded$<$<CONFIG:Debug>:Debug>")
endif()
install(TARGETS mesh_demo RUNTIME DESTINATION nmos2d/bin)

if(SKBUILD)
  install(FILES examples/planar_nmos.py DESTINATION "${SKBUILD_DATA_DIR}/share/nmos2d/examples")
endif()
