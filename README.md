# nmos2d · 二维平面 NMOS 器件仿真

[Documentation](https://qianyuyingluo.github.io/nmos2d/) · [中文文档](https://qianyuyingluo.github.io/nmos2d/zh.html)

nmos2d 在硅和栅氧层的二维网格上联立求解泊松方程与载流子漂移扩散方程，计算端口电流、栅电荷及器件内部的物理场。Python 接口调用随 wheel 安装的 C++ 求解器，运行时只依赖 Python 标准库。

## 安装与发行示例

Windows x64，Python 3.10 及以上：

```powershell
python -m pip install .\nmos2d-0.2.0-py3-none-win_amd64.whl
```

发行示例 `examples/planar_nmos.py` 显式填写论文的器件、网格、偏压和阈值提取电流。将示例复制到工作目录，在 IDLE 中打开后按 F5 运行。安装 wheel 后可在 PowerShell 中复制示例：

```powershell
python -c "from importlib.metadata import distribution; from shutil import copyfile; f = next(p for p in distribution('nmos2d').files if p.name == 'planar_nmos.py'); copyfile(f.locate(), 'planar_nmos.py')"
```

各计算入口都要求传入 `device` 和 `mesh`。例如，使用自己填写的器件和网格求单个工作点：

```python
point = nmos2d.solve(device, mesh=mesh, vgs_v=vg, vds_v=vd)
print(point.drain_current_a)
```

## 器件与网格

创建 `Device` 时按下表填写。平带电压和栅功函数均须显式传入，其中一项填数值，另一项填 `None`。衬底接源极。

| Device 参数 | 含义 |
| --- | --- |
| `gate_length_um`, `width_um` | 栅长、垂直于二维剖面的沟道宽度，µm |
| `oxide_thickness_nm`, `silicon_depth_um` | 栅氧厚度（nm）、硅区深度（µm） |
| `source_length_um`, `drain_length_um` | 源区、漏区横向长度，µm。总长由源长、栅长和漏长相加得到，栅极居中 |
| `source_junction_depth_um`, `drain_junction_depth_um` | 源结、漏结深度，µm |
| `substrate_doping_cm3`, `source_doping_cm3`, `drain_doping_cm3` | 衬底受主、源区施主、漏区施主浓度，cm⁻³ |
| `intrinsic_density_cm3`, `temperature_k` | 本征载流子浓度（cm⁻³）、温度（K） |
| `silicon_permittivity`, `oxide_permittivity` | 硅和栅氧的相对介电常数 |
| `electron_mobility_cm2_vs`, `hole_mobility_cm2_vs` | 电子和空穴迁移率，cm²/(V·s) |
| `flat_band_v`, `gate_work_function_ev` | 平带电压（V）或栅功函数（eV），二选一 |

创建 `Mesh` 时填写 `nx`、`ny_si`、`ny_ox` 和 `surface_refinement_um`，分别是横向列数、硅层数、栅氧层数和表面加密深度（µm）。深度填 0 可关闭表面加密。

## 计算接口

| 接口 | 除器件和网格外的仿真输入 |
| --- | --- |
| `solve` | 单个工作点的 `vgs_v` 和 `vds_v` |
| `transfer` | 固定 `vds_v` 及栅压起点、终点、步长 |
| `output` | `gate_voltages_v` 以及漏压起点、终点、步长 |
| `scan` | `bias=ScanBias(...)`，包含栅漏扫描起止值与步长、开关态栅漏电压、低/高漏压、差分半步长和阈值参考电流（A） |
| `characterize` | `bias=Bias(...)`，在上述参数基础上填写输出曲线的栅压列表和静电计算的栅压 `electrostatic_gate_v` |

`scan` 用栅压和漏压的笛卡尔积生成直流点，并在导通栅压、高漏压处取四个差分点。开关态和两条转移曲线的取样电压须落在扫描网格上。扫描结果包含端口电流、栅电荷、收敛状态和残差。设置 `save_fields=True` 可导出开关态及高漏压分布。`characterize` 输出伏安曲线、场分布和电学指标。

支持并行的接口默认使用一个线程，传入 `workers=N` 可指定线程数。`scan` 和 `characterize` 的 `output_dir` 用于保存 CSV，省略时创建临时目录。

## 命令行与源码安装

`nmos2d --help` 显示命令格式。命令行计算需使用 `--stdin-config`，从标准输入按行读取参数名和值。名称与 Python 接口的字段一致，栅功函数和平带电压只写选用的一项。

从源码构建需要 C++17 编译器。在项目根目录运行 `python -m pip install .`。
