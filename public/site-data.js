// 由 scripts/build-catalog.mjs 根据 src/data/catalog.json 自动生成。
window.siteCatalog = {
  "sections": [
    {
      "id": "collection-1",
      "name": "电子世界",
      "href": "collection-1.html",
      "items": [
        {
          "label": "电子玩家",
          "href": "electronics-player.html"
        },
        {
          "label": "硬件学习",
          "href": "hardware-learning.html"
        },
        {
          "label": "嵌入式软件",
          "href": "article-6.html"
        },
        {
          "label": "作品集",
          "href": "portfolio.html"
        },
        {
          "label": "电源PCB",
          "href": "power-pcb.html"
        },
        {
          "label": "高速PCB",
          "href": "high-speed-pcb.html"
        },
        {
          "label": "常规PCB",
          "href": "general-pcb.html"
        }
      ]
    },
    {
      "id": "collection-2",
      "name": "电气与控制",
      "href": "collection-2.html",
      "items": [
        {
          "label": "电机控制",
          "href": "motor-control.html"
        },
        {
          "label": "电力系统运行与控制",
          "href": "power-system-control.html"
        },
        {
          "label": "机电控制",
          "href": "mechatronic-control.html"
        },
        {
          "label": "电力电子控制",
          "href": "power-electronics-control.html"
        },
        {
          "label": "继电保护",
          "href": "relay-protection.html"
        }
      ]
    },
    {
      "id": "collection-3",
      "name": "程序设计",
      "href": "collection-3.html",
      "items": [
        {
          "label": "编程语言",
          "href": "article-4.html"
        },
        {
          "label": "框架与库",
          "href": "article-5.html"
        },
        {
          "label": "软件工程",
          "href": "software-engineering.html"
        },
        {
          "label": "数据结构和算法",
          "href": "algorithms.html"
        },
        {
          "label": "行业内知识",
          "href": "industry-knowledge.html"
        },
        {
          "label": "系统与工具",
          "href": "systems-tools.html"
        },
        {
          "label": "80%-100%古法编程存档",
          "href": "handcrafted-code-archive.html",
          "description": "收录以手工编写为主的旧作，保留当时的代码与思路，并注明后来发现的问题。"
        }
      ]
    },
    {
      "id": "collection-5",
      "name": "杂谈杂学",
      "href": "collection-5.html",
      "items": [
        {
          "label": "编曲手记",
          "href": "arranging-notes.html"
        },
        {
          "label": "英语进阶",
          "href": "english-learning.html"
        },
        {
          "label": "日语札记",
          "href": "japanese-notes.html"
        },
        {
          "label": "粤语拾遗",
          "href": "cantonese-notes.html"
        },
        {
          "label": "强身指南",
          "href": "fitness-guide.html"
        }
      ]
    },
    {
      "id": "collection-4",
      "name": "每月好事情",
      "href": "collection-4.html",
      "items": [
        {
          "label": "2026年11月",
          "href": "monthly-2026-11.html"
        },
        {
          "label": "2026年10月",
          "href": "monthly-2026-10.html"
        }
      ]
    }
  ],
  "posts": [
    {
      "href": "renesas-ra2t1-hall-six-step-motor.html",
      "title": "【瑞萨RA2T1-48PIN-V1.0评测】（4）霍尔六步换相原型搭建、波形验证，以及实际电机短时空载转动",
      "summary": "RA2T1 搭配 ATK-PD6010B 驱动板，记录霍尔六步换相原型搭建、驱动接口与波形验证、实际电机短时空载试转，以及当前完成范围和后续工作。",
      "section": "collection-1",
      "category": "article-6.html",
      "date": "2026-12-06T02:34+08:00",
      "dateLabel": "2026-12-06 02:34"
    },
    {
      "href": "renesas-ra2t1-complementary-pwm-deadtime.html",
      "title": "【瑞萨RA2T1-48PIN-V1.0评测】（3）GPT互补PWM、死区时间配置及实测",
      "summary": "RA2T1 的 GPT 互补 PWM 与死区时间配置，使用外部按键调整频率、占空比和死区，并通过 DS100 示波器双通道观察输出波形。",
      "section": "collection-1",
      "category": "article-6.html",
      "date": "2026-12-05T16:04+08:00",
      "dateLabel": "2026-12-05 16:04"
    },
    {
      "href": "monthly-2026-11.html",
      "title": "2026年11月",
      "summary": "北京面试与旅行、划船机记录、杂志和大餐，还有Code Market与星露谷。",
      "section": "collection-4",
      "category": null,
      "date": "2026-12-01",
      "dateLabel": "2026年12月1日"
    },
    {
      "href": "mathbuddy-gui-archive.html",
      "title": "MathBuddyGUI：MATLAB多功能计算器，2060行代码（更新，附详细README.md文档）",
      "summary": "MATLAB 课程设计旧作：保留知乎项目介绍、交互与程序架构说明、7 张配图及完整源码，并注明约 9.7% 的原始代码由 AI 辅助生成。",
      "section": "collection-3",
      "category": "handcrafted-code-archive.html",
      "date": "2023-12-04T11:47:34+08:00",
      "dateLabel": "2023-12-04 11:47:34"
    },
    {
      "href": "cumcm-2020-c-python-archive.html",
      "title": "数学建模 || 记20国赛C模拟赛（上一篇文章是20国赛B）",
      "summary": "2022 年的数学建模模拟赛旧作：记录 AHP 信贷分配、数据预处理和 Python 实现，保留原代码，并补记 2026.11.14 发现的流失率取列 bug。",
      "section": "collection-3",
      "category": "handcrafted-code-archive.html",
      "date": "2022-08-17T20:40:08+08:00",
      "dateLabel": "2022-08-17 20:40:08"
    },
    {
      "href": "lanqiao-gcd-lcm-notes.html",
      "title": "蓝桥杯数论总结：最大公约数和最小公倍数",
      "summary": "最大公约数与最小公倍数的 Python 实现、LCM 公式推导和 GCD 性质证明，以及蓝桥杯、洛谷题单与相关题解。",
      "section": "collection-3",
      "category": "algorithms.html",
      "date": "2023-05-22T19:07:10+08:00",
      "dateLabel": "2023-05-22 19:07:10"
    },
    {
      "href": "evermemos-dev-vscode.html",
      "title": "我的第一个VSCode玩具级插件：evermemos-dev-vscode（已开源）",
      "summary": "我的第一个开源 VS Code 插件：将 EverMemOS 记忆服务接入编辑器，记录参赛经历，并附中英文功能、安装及使用说明。",
      "section": "collection-3",
      "category": "systems-tools.html",
      "date": "2026-05-16T22:01+08:00",
      "dateLabel": "2026-05-16 22:01"
    },
    {
      "href": "windows11-ubuntu-dual-boot.html",
      "title": "Windows11系统电脑安装双系统Ubuntu Desktop 24.04.3 LTS系统攻略",
      "summary": "Windows 11 与 Ubuntu Desktop 24.04.3 LTS 双系统安装记录：制作启动盘、划分磁盘空间、设置启动方式与手动分区。",
      "section": "collection-3",
      "category": "systems-tools.html",
      "date": "2026-02-11T19:45+08:00",
      "dateLabel": "2026-02-11 19:45"
    },
    {
      "href": "windows11-bitlocker-decryption.html",
      "title": "Win11重置电脑后BitLocker固态硬盘“解密过久”的解决方案",
      "summary": "Windows 11 重置后 BitLocker 解密长时间停滞的处理记录，包含状态查询、报错信息、磁盘修复及后续加解密过程。",
      "section": "collection-3",
      "category": "systems-tools.html",
      "date": "2026-02-11T19:45+08:00",
      "dateLabel": "2026-02-11 19:45"
    },
    {
      "href": "lubancat2-ubuntu-ssh-vnc.html",
      "title": "Ubuntu24下鲁班猫2使用网线SSH 终端登录与远程桌面实现教程（PuTTY+VNC Viewer）",
      "summary": "在 Ubuntu 24 下通过网线连接鲁班猫2，使用 PuTTY 登录 SSH、配置 x11vnc 和静态 IP，并通过 VNC Viewer 访问远程桌面。",
      "section": "collection-1",
      "category": "article-6.html",
      "date": "2026-05-11T18:40+08:00",
      "dateLabel": "2026-05-11 18:40"
    },
    {
      "href": "kotlin-first-line-notes.html",
      "title": "快速入门Kotlin-《第一行代码Android》笔记",
      "summary": "《第一行代码Android》的 Kotlin 学习笔记：变量与函数、条件与循环、类与接口、集合与 Lambda、空安全及默认参数。",
      "section": "collection-3",
      "category": "article-4.html",
      "date": "2023-05-02T20:02:40+08:00",
      "dateLabel": "2023-05-02 20:02:40"
    },
    {
      "href": "altium-education-pcb-design-steps.html",
      "title": "Altium Education: PCB Design nine steps 原文及翻译",
      "summary": "从新产品构思、概念验证到设计、制造、装配、调试、认证与量产的中英对照。原文来自 Altium Education，HPC2H2 仅做翻译。",
      "section": "collection-1",
      "category": "general-pcb.html",
      "date": "2026-11-14",
      "dateLabel": "2026年11月14日"
    },
    {
      "href": "renesas-ra2t1-clock-gpio-pwm-adc.html",
      "title": "【瑞萨RA2T1-48PIN-V1.0评测】（2）时钟、GPIO、PWM与ADC配置及实测",
      "summary": "RA2T1 的引脚核查、RASC 配置与 Keil 代码，通过外部按键切换 GPIO、PWM、CLKOUT 和 ADC 实验，并记录示波器波形及采样结果。",
      "section": "collection-1",
      "category": "article-6.html",
      "date": "2026-11-13T22:10+08:00",
      "dateLabel": "2026-11-13 22:10"
    },
    {
      "href": "renesas-ra2t1-rasc-keil.html",
      "title": "【瑞萨RA2T1-48PIN-V1.0评测】（1）RASC＋FSP生成Keil工程：CMSIS-DAP烧写与调试实战",
      "summary": "配置 RASC＋FSP 环境，图形化配置引脚并生成 Keil 工程，使用 CMSIS-DAP 完成烧写配置和断点调试。",
      "section": "collection-1",
      "category": "article-6.html",
      "date": "2026-11-06T22:31+08:00",
      "dateLabel": "2026-11-06 22:31"
    },
    {
      "href": "monthly-2026-10.html",
      "title": "2026年10月",
      "summary": "简单总结下这个月干了些啥好事情。",
      "section": "collection-4",
      "category": null,
      "date": "2026-10-31",
      "dateLabel": "2026年10月31日"
    },
    {
      "href": "landscape-led-badge.html",
      "title": "山水画摆件",
      "summary": "今天用LED胸牌也做了一个山水摆件，chill。",
      "section": "collection-1",
      "category": "electronics-player.html",
      "date": "2026-10-16",
      "dateLabel": "2026年10月16日"
    },
    {
      "href": "flyback-220v-5v2a.html",
      "title": "拆一个反激 220v交流转5V2A电源适配器",
      "summary": "为什么拓扑是反激？",
      "section": "collection-1",
      "category": "electronics-player.html",
      "date": "2026-10-12",
      "dateLabel": "2026年10月12日"
    },
    {
      "href": "dotnet-design-notes.html",
      "title": "读 .NET 官方文档：七个设计要点与我的理解",
      "summary": "结合串口通信和上位机开发，理解 .NET 的技术栈、安全代码、动态能力、原生互操作与跨平台设计。",
      "section": "collection-3",
      "category": "article-5.html",
      "date": "2026-10-20",
      "dateLabel": "2026年10月20日"
    },
    {
      "href": "csharp-basics-3.html",
      "title": "C#基础3：字符串类与静态方法",
      "summary": "C# 字符串常用方法、静态成员、类型转换与异常处理、扩展方法和属性封装。",
      "section": "collection-3",
      "category": "article-4.html",
      "date": "2026-10-20",
      "dateLabel": "2026年10月20日"
    },
    {
      "href": "csharp-basics-2.html",
      "title": "C#基础2",
      "summary": "C# 类与对象、构造函数、访问修饰符，以及超市商品查询和排序示例。",
      "section": "collection-3",
      "category": "article-4.html",
      "date": "2026-10-14T18:37+08:00",
      "dateLabel": "2026-10-14 18:37"
    },
    {
      "href": "csharp-basics-1.html",
      "title": "C#基础1",
      "summary": "C# 控制台输入输出、变量与数组、循环、九九乘法表和冒泡排序示例。",
      "section": "collection-3",
      "category": "article-4.html",
      "date": "2026-10-14",
      "dateLabel": "2026年10月14日"
    },
    {
      "href": "html-basics.html",
      "title": "Web前端笔记|HTML5基础结构、标题与段落、图像与超链接",
      "summary": "HTML5 文档结构、标题段落、文字样式、图像与超链接的基础笔记。",
      "section": "collection-3",
      "category": "article-4.html",
      "date": "2023-05-16T20:11+08:00",
      "dateLabel": "2023-05-16 20:11"
    },
    {
      "href": "html-tables-forms.html",
      "title": "Web前端笔记|表格、＜div＞标签、＜span＞标签、列表、表单",
      "summary": "HTML 表格、div、span、列表与表单的基础用法和代码示例。",
      "section": "collection-3",
      "category": "article-4.html",
      "date": "2023-05-30T15:35+08:00",
      "dateLabel": "2023-05-30 15:35"
    },
    {
      "href": "yeahbot-yh-k32.html",
      "title": "Yeahbot串口总线舵机常用指令表，基于6路舵机板（YH-K32控制板）的程序和设置",
      "summary": "Yeahbot 总线舵机常用指令、串口控制代码，以及 YH-K32 板载资源和 FlyMCU 烧写配置。",
      "section": "collection-1",
      "category": "article-6.html",
      "date": "2026-03-23T14:48+08:00",
      "dateLabel": "2026-03-23 14:48"
    },
    {
      "href": "opencv-lab-threshold.html",
      "title": "gpt4实现对摄像头帧缓冲区图像的LAB阈值选择界面（python-opencv)",
      "summary": "用 Python、OpenCV 和 Tkinter 调整摄像头画面的 LAB 阈值，附界面和代码。",
      "section": "collection-3",
      "category": "article-5.html",
      "date": "2023-07-05T21:20+08:00",
      "dateLabel": "2023-07-05 21:20"
    },
    {
      "href": "kmp-notes.html",
      "title": "蓝桥杯KMP总结",
      "summary": "KMP 字符串匹配的参考资料、蓝桥杯题目和代码。",
      "section": "collection-3",
      "category": "algorithms.html",
      "date": "2023-05-28T17:22+08:00",
      "dateLabel": "2023-05-28 17:22"
    },
    {
      "href": "python-gc-notes.html",
      "title": "gpt4写Python“gc”模块文档，答使用del后变量是否被回收，Python3“gc”模块与Micropython里“gc”模块对比",
      "summary": "Python gc 模块、del 与对象回收，以及 Python 和 MicroPython 的 gc 模块对比。",
      "section": "collection-3",
      "category": "article-4.html",
      "date": "2023-07-01T21:24+08:00",
      "dateLabel": "2023-07-01 21:24"
    },
    {
      "href": "stm32-dma-can-zigbee.html",
      "title": "STM32F103双机通信：基于ReceiveToIdle DMA、CAN与ZigBee的无阻塞数据转发桥接",
      "summary": "STM32F103 双机通信的 ReceiveToIdle DMA、CAN 与 ZigBee 配置和代码。",
      "section": "collection-1",
      "category": "article-6.html",
      "date": "2025-11-07T15:48+08:00",
      "dateLabel": "2025-11-07 15:48"
    },
    {
      "href": "zigbee-dl22.html",
      "title": "【无线传输串口数据】ZigBee收发器DL-22用法",
      "summary": "DL-22 模块说明书、串口接线，以及波特率、频道和点对点通信设置。",
      "section": "collection-1",
      "category": "article-6.html",
      "date": "2025-11-02T10:25+08:00",
      "dateLabel": "2025-11-02 10:25"
    },
    {
      "href": "binary-search-notes.html",
      "title": "蓝桥三十一天刷题（python组）||二分法总结",
      "summary": "整数二分与实数二分的 Python 模板，以及求阶乘、最少刷题数和一元三次方程题解。",
      "section": "collection-3",
      "category": "algorithms.html",
      "date": "2023-03-18T12:08+08:00",
      "dateLabel": "2023-03-18 12:08"
    },
    {
      "href": "power-system-operation-notes.html",
      "title": "电力系统运行计算笔记：经济调度、机组组合、动态规划、低频减载与状态估计",
      "summary": "五道电力系统运行计算例题及解题步骤。",
      "section": "collection-2",
      "category": "power-system-control.html",
      "date": "2026-10-13",
      "dateLabel": "2026年10月13日"
    },
    {
      "href": "quant-timing-notes.html",
      "title": "量化择时策略入门与实操-笔记（同花顺金融量化实验室python实现）",
      "summary": "指数估值择时、指数轮动与风险平价仓位管理的课程笔记，附 Python 代码。",
      "section": "collection-3",
      "category": "industry-knowledge.html",
      "date": "2022-10-28T17:39+08:00",
      "dateLabel": "2022-10-28 17:39"
    },
    {
      "href": "ee505-frequency-control-quick-notes.html",
      "title": "Frequency control: concise worked notes",
      "summary": "Worked calculations for primary frequency control, AGC, exhausted reserve and tie-line trips.",
      "section": "collection-2",
      "category": "power-system-control.html",
      "date": "2026-11-19",
      "dateLabel": "2026-11-19"
    },
    {
      "href": "ee505-voltage-control-quick-notes.html",
      "title": "Voltage control: concise worked notes",
      "summary": "Voltage and reactive-power control, two-bus power flow, capacitor output, power-factor correction and TCR calculations.",
      "section": "collection-2",
      "category": "power-system-control.html",
      "date": "2026-11-19",
      "dateLabel": "2026-11-19"
    }
  ]
};
