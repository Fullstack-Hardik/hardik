---
Title: "How NVIDIA AI GPUs Are Made: From Silicon to Blackwell and Rubin"
Slug: "/blog/how-nvidia-ai-gpus-are-made-blackwell-rubin-hbm"
Meta Title: "How NVIDIA AI GPUs Are Made: From Silicon to Blackwell and Rubin | Hardik Yadav"
Meta Description: "Follow NVIDIA AI chips from architecture and wafer fabrication to HBM, TSMC CoWoS packaging, testing, and rack-scale Vera Rubin systems."
Category: "AI Hardware"
Tags: "NVIDIA, GPU, Blackwell, Rubin, HBM, Semiconductors"
Author: "Hardik Yadav"
Featured Image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop"
---

An NVIDIA AI accelerator starts as a design, becomes patterned silicon, and only becomes useful after it is connected to memory, power, cooling and software. **NVIDIA designs the GPU and platform; manufacturing partners fabricate, package and assemble the hardware.** A single GPU, the package around it, and an entire AI rack are three different things.

## 1. Design: decide what the GPU has to do

A CPU is built to handle a wide variety of work, including complex control flow. A GPU trades some of that flexibility for a large number of lanes that can work in parallel. For AI workloads, NVIDIA Tensor Cores accelerate matrix operations common in neural networks. The design also needs memory controllers, caches, interconnects, and circuitry to handle power and clocks.

Engineers turn architecture into logic, verify it, and use electronic design automation to place gates and route connections. The final design is prepared for the foundry in a step called **tape-out**. Performance still depends on the software and the workload; a GPU with large peak arithmetic throughput can wait on memory or network transfers.

## 2. Fabrication: make the dies on a wafer

A foundry builds chips on a silicon wafer in layers. In a simplified process, materials are deposited, light transfers a pattern into a light-sensitive coating, selected areas are etched or otherwise modified, and the cycle is repeated. Layers of metal eventually connect the transistors. Lithography creates patterns; it is not the entire manufacturing process.

Multiple dies are made together on the wafer. Parts are tested and selected, then the wafer is cut. A process name like “3 nm” denotes a manufacturing generation, not one universal measurement that describes every transistor. The exact recipe, yield and allocation can vary and should not be inferred from a press release.

## 3. Packaging: bring compute and memory together

**HBM**, high-bandwidth memory, stacks DRAM dies and sits close to the GPU in the package. Wide connections move large amounts of data in parallel. Capacity is how much can fit; bandwidth is how fast you can move it. A bigger capacity does not automatically make every operation faster.

**CoWoS**, TSMC’s Chip-on-Wafer-on-Substrate family, helps integrate logic and memory in one package. Depending on the specific packaging variant, an interposer or other redistribution structure provides dense connections. The substrate then connects the package to the rest of the system. HBM is not the same thing as CoWoS: one stores data, the other describes how components are integrated.

```text
GPU design → wafer fabrication → tested GPU dies
                                      ↓
                           GPU dies + HBM stacks
                                      ↓
                    advanced package → module → rack
```

## 4. Testing and system integration

The job is not finished at wafer test. Package, module and system checks look for faults and verify operation under expected power, temperature and memory conditions. At rack level, power delivery, liquid cooling, and GPU-to-GPU links matter. Within a system, NVLink can help GPUs exchange data; networking such as Ethernet or InfiniBand can connect systems at a larger scale.

## Blackwell and Rubin: why the generation matters

Blackwell is an AI GPU architecture; Vera Rubin is the broader next-generation platform centered on Rubin GPUs and Vera CPUs. NVIDIA documents Rubin with **up to 288 GB of HBM4 per GPU** and identifies two GPU dies per GPU in its NVL72 reference system. The “72” refers to GPUs in that rack-scale configuration, not to cores on one chip.

In November 2026 NVIDIA reported that Vera Rubin NVL72 and Vera CPUs began volume shipments in the third quarter of that year. That is a vendor-reported shipment milestone, not an independent benchmark or a promise that every variant is available everywhere.

For a developer, the practical takeaway is to ask **where the workload waits**. Long-context serving can stress memory capacity and transfer. Distributed workloads can stress communication. A list of peak FLOPS cannot tell you either on its own.

**Sources:** [ASML chip manufacturing overview](https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made) · [TSMC 3DFabric packaging](https://3dfabric.tsmc.com/english/dedicatedFoundry/technology/3DFabric.htm) · [NVIDIA Rubin GPU architecture](https://developer.nvidia.com/blog/inside-nvidia-rubin-gpu-architecture-powering-the-era-of-agentic-ai/) · [Vera Rubin NVL72 reference hardware](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/system-hardware) · [NVIDIA November 2026 supply-chain update](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Expands-Commitments-With-Supply-Chain-Partners-to-Support-AI-Infrastructure-Buildout/default.aspx)
