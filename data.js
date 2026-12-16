// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-16 04:43:54
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-16 04:43 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-16",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3632.17,
      "change": 4.61,
      "changePct": "+0.13%",
      "high": 3638.81,
      "low": 3606.47,
      "volume": 267258096.0,
      "amount": 422597340000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10856.52,
      "change": 84.65,
      "changePct": "+0.79%",
      "high": 10909.47,
      "low": 10680.82,
      "volume": 324396396.0,
      "amount": 480626190000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2371.7,
      "change": 42.54,
      "changePct": "+1.83%",
      "high": 2391.05,
      "low": 2302.88,
      "volume": 89443562.0,
      "amount": 218734810000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1361.67,
      "change": 17.87,
      "changePct": "+1.33%",
      "high": 1373.23,
      "low": 1322.8,
      "volume": 6856244.0,
      "amount": 59599020000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 4003.67,
      "change": 12.34,
      "changePct": "+0.31%",
      "high": 4012.61,
      "low": 3965.31,
      "volume": 80261877.0,
      "amount": 243789970000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6612.3,
      "change": 55.55,
      "changePct": "+0.85%",
      "high": 6642.37,
      "low": 6515.95,
      "volume": 83430076.0,
      "amount": 157961680000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "1.58万亿",
      "label": "成交额",
      "rawAmount": 1583309010000.0,
      "change": ""
    },
    "upDown": {
      "val": "3,698/1,150",
      "label": "涨/跌家数",
      "rawUp": 3698,
      "rawDown": 1150,
      "change": ""
    },
    "northFlow": {
      "val": "+0.00亿",
      "label": "北向资金",
      "northNet": 0.0,
      "shNet": 0.0,
      "szNet": 0.0,
      "southNet": 0,
      "available": true
    }
  },
  "capitalFlow": {
    "totalInflow": 15.52,
    "totalOutflow": 0,
    "netFlow": 15.52,
    "netFlowTrend": [
      3.1,
      6.21,
      9.31,
      12.42,
      15.52
    ],
    "northBound": {
      "net": 0.0,
      "shanghai": 0.0,
      "shenzhen": 0.0,
      "available": true
    },
    "southBound": {
      "net": 0
    },
    "margin": {
      "balance": 0,
      "change": 0,
      "available": false
    }
  },
  "sectorFlow": [
    {
      "name": "通信",
      "inflow": 6.97,
      "pct": 2.93
    },
    {
      "name": "半导体",
      "inflow": 2.1,
      "pct": 1.49
    },
    {
      "name": "5G",
      "inflow": 1.49,
      "pct": 3.03
    },
    {
      "name": "煤炭",
      "inflow": 1.19,
      "pct": 2.08
    },
    {
      "name": "芯片",
      "inflow": 1.04,
      "pct": 1.37
    },
    {
      "name": "创新药",
      "inflow": 0.7,
      "pct": 0.38
    },
    {
      "name": "医药",
      "inflow": 0.64,
      "pct": 0.26
    },
    {
      "name": "有色",
      "inflow": 0.53,
      "pct": 0.75
    },
    {
      "name": "医疗",
      "inflow": 0.46,
      "pct": 0.3
    },
    {
      "name": "军工",
      "inflow": 0.4,
      "pct": 0.42
    },
    {
      "name": "光伏",
      "inflow": 0.25,
      "pct": 1.08
    },
    {
      "name": "新能源车",
      "inflow": 0.21,
      "pct": 1.13
    },
    {
      "name": "人工智能",
      "inflow": 0.2,
      "pct": 1.81
    },
    {
      "name": "云计算",
      "inflow": 0.16,
      "pct": 1.3
    },
    {
      "name": "新能源",
      "inflow": 0.14,
      "pct": 1.08
    },
    {
      "name": "电子",
      "inflow": 0.09,
      "pct": 1.46
    },
    {
      "name": "计算机",
      "inflow": 0.04,
      "pct": 0.51
    },
    {
      "name": "银行",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "钢铁",
      "inflow": -0.11,
      "pct": -0.1
    },
    {
      "name": "券商",
      "inflow": -0.81,
      "pct": -0.22
    }
  ],
  "sectors": [
    {
      "name": "5G",
      "code": "515050",
      "price": 0.647,
      "changePct": 3.03,
      "change": 0.019,
      "turnover": 4.97
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.421,
      "changePct": 2.93,
      "change": 0.012,
      "turnover": 23.22
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.225,
      "changePct": 2.08,
      "change": 0.025,
      "turnover": 3.95
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.789,
      "changePct": 1.81,
      "change": 0.014,
      "turnover": 0.66
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.82,
      "changePct": 1.49,
      "change": 0.012,
      "turnover": 7.01
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.624,
      "changePct": 1.46,
      "change": 0.009,
      "turnover": 0.31
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.889,
      "changePct": 1.37,
      "change": 0.012,
      "turnover": 3.46
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.404,
      "changePct": 1.3,
      "change": 0.018,
      "turnover": 0.53
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.253,
      "changePct": 1.13,
      "change": 0.014,
      "turnover": 0.69
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.865,
      "changePct": 1.08,
      "change": 0.02,
      "turnover": 0.48
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.658,
      "changePct": 1.08,
      "change": 0.007,
      "turnover": 0.83
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.335,
      "changePct": 0.75,
      "change": 0.01,
      "turnover": 1.78
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 0.99,
      "changePct": 0.51,
      "change": 0.005,
      "turnover": 0.15
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.959,
      "changePct": 0.42,
      "change": 0.004,
      "turnover": 1.32
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.792,
      "changePct": 0.38,
      "change": 0.003,
      "turnover": 2.35
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.336,
      "changePct": 0.3,
      "change": 0.001,
      "turnover": 1.55
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.386,
      "changePct": 0.26,
      "change": 0.001,
      "turnover": 2.12
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.892,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 4.86
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.024,
      "changePct": -0.1,
      "change": -0.001,
      "turnover": 0.36
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.461,
      "changePct": -0.22,
      "change": -0.001,
      "turnover": 2.71
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.75,
      "changePct": -0.27,
      "change": -0.002,
      "turnover": 1.14
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.911,
      "changePct": -0.44,
      "change": -0.004,
      "turnover": 0.37
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.725,
      "changePct": -0.68,
      "change": -0.005,
      "turnover": 0.24
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.96,
      "changePct": -0.72,
      "change": -0.007,
      "turnover": 0.03
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.429,
      "changePct": -0.83,
      "change": -0.012,
      "turnover": 0.26
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.065,
      "changePct": -1.02,
      "change": -0.011,
      "turnover": 0.88
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.547,
      "changePct": -1.8,
      "change": -0.01,
      "turnover": 0.22
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.467,
      "changePct": -1.89,
      "change": -0.009,
      "turnover": 5.37
    }
  ],
  "etfFlow": [
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.439,
      "changePct": 1.34,
      "amount": 52.62,
      "netFlow": 13.15
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.661,
      "changePct": 0.92,
      "amount": 23.12,
      "netFlow": 5.78
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.078,
      "changePct": 0.32,
      "amount": 17.64,
      "netFlow": 4.41
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.82,
      "changePct": 1.49,
      "amount": 7.01,
      "netFlow": 1.75
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.848,
      "changePct": 0.07,
      "amount": 6.64,
      "netFlow": 1.66
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.964,
      "changePct": 0.33,
      "amount": 5.65,
      "netFlow": 1.41
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.258,
      "changePct": 0.38,
      "amount": 4.21,
      "netFlow": 1.05
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.386,
      "changePct": 0.26,
      "amount": 2.12,
      "netFlow": 0.53
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.865,
      "changePct": 1.08,
      "amount": 0.48,
      "netFlow": 0.12
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.461,
      "changePct": -0.22,
      "amount": 2.71,
      "netFlow": -0.68
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.078,
      "changePct": 0.32,
      "amount": 17.64,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.848,
      "changePct": 0.07,
      "amount": 6.64,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.661,
      "changePct": 0.92,
      "amount": 23.12,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.258,
      "changePct": 0.38,
      "amount": 4.21,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.964,
      "changePct": 0.33,
      "amount": 5.65,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "5G",
      "turnover": 4.97,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "通信",
      "turnover": 23.22,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "煤炭",
      "turnover": 3.95,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "人工智能",
      "turnover": 0.66,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "半导体",
      "turnover": 7.01,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "电子",
      "turnover": 0.31,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "芯片",
      "turnover": 3.46,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "云计算",
      "turnover": 0.53,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源车",
      "turnover": 0.69,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.48,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "光伏",
      "turnover": 0.83,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 1.78,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.15,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 1.32,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 2.35,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 1.55,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医药",
      "turnover": 2.12,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "银行",
      "turnover": 4.86,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.36,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 2.71,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    }
  ],
  "funds": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "nav": 4.0143,
      "ret1w": 2.07,
      "ret1m": 2.64,
      "ret3m": 1.83,
      "ret6m": -10.11,
      "ret1y": -19.28,
      "ret2y": 5.92,
      "ret3y": 67.19
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.6837,
      "ret1w": 0.93,
      "ret1m": -1.08,
      "ret3m": -2.28,
      "ret6m": -33.52,
      "ret1y": -46.13,
      "ret2y": -30.32,
      "ret3y": -1.81
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.3973,
      "ret1w": 2.17,
      "ret1m": 0.88,
      "ret3m": 3.4,
      "ret6m": -40.04,
      "ret1y": -46.35,
      "ret2y": -3.82,
      "ret3y": 70.74
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.8175,
      "ret1w": -0.21,
      "ret1m": 1.88,
      "ret3m": 6.42,
      "ret6m": 17.14,
      "ret1y": 20.68,
      "ret2y": 3.52,
      "ret3y": 5.61
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.8182,
      "ret1w": -0.2,
      "ret1m": 2.46,
      "ret3m": -6.48,
      "ret6m": -7.1,
      "ret1y": -25.97,
      "ret2y": -32.81,
      "ret3y": -25.85
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.5276,
      "ret1w": -0.15,
      "ret1m": 2.95,
      "ret3m": -3.75,
      "ret6m": -5.69,
      "ret1y": -15.98,
      "ret2y": -27.76,
      "ret3y": 0.43
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.2932,
      "ret1w": 0.18,
      "ret1m": 1.44,
      "ret3m": 0.59,
      "ret6m": -1.35,
      "ret1y": -2.06,
      "ret2y": -0.25,
      "ret3y": 26.98
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.66,
      "ret1w": 0.85,
      "ret1m": 2.03,
      "ret3m": 1.03,
      "ret6m": -11.09,
      "ret1y": -21.33,
      "ret2y": -7.11,
      "ret3y": 20.82
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1143,
      "ret1w": 0.42,
      "ret1m": -0.14,
      "ret3m": 0.73,
      "ret6m": -14.86,
      "ret1y": -21.89,
      "ret2y": -10.6,
      "ret3y": 6.04
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.485,
      "ret1w": 1.47,
      "ret1m": -0.28,
      "ret3m": -2.47,
      "ret6m": -24.51,
      "ret1y": -30.95,
      "ret2y": 8.33,
      "ret3y": 100.89
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.233,
      "ret1w": -0.72,
      "ret1m": 0.9,
      "ret3m": 6.38,
      "ret6m": 13.43,
      "ret1y": 16.87,
      "ret2y": 0.98,
      "ret3y": -6.16
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.117,
      "ret1w": -0.89,
      "ret1m": 0.76,
      "ret3m": -4.85,
      "ret6m": -7.39,
      "ret1y": -5.07,
      "ret2y": -12.81,
      "ret3y": -5.28
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.3619,
      "ret1w": 3.68,
      "ret1m": 1.07,
      "ret3m": 10.92,
      "ret6m": -18.44,
      "ret1y": -51.79,
      "ret2y": -53.92,
      "ret3y": -31.13
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9492,
      "ret1w": -0.96,
      "ret1m": 0.83,
      "ret3m": 2.38,
      "ret6m": 2.52,
      "ret1y": 5.81,
      "ret2y": -0.4,
      "ret3y": -0.45
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.4203,
      "ret1w": 0.39,
      "ret1m": 0.5,
      "ret3m": 0.79,
      "ret6m": -12.74,
      "ret1y": -20.2,
      "ret2y": -7.69,
      "ret3y": 16.37
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.4249,
      "ret1w": 2.44,
      "ret1m": -0.12,
      "ret3m": 0.7,
      "ret6m": -38.19,
      "ret1y": -52.82,
      "ret2y": -4.43,
      "ret3y": 37.54
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6468,
      "ret1w": -0.07,
      "ret1m": 0.9,
      "ret3m": 3.14,
      "ret6m": 4.77,
      "ret1y": 1.38,
      "ret2y": 0.52,
      "ret3y": 5.73
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.891,
      "ret1w": -1.0,
      "ret1m": -3.15,
      "ret3m": -3.15,
      "ret6m": -10.27,
      "ret1y": 2.65,
      "ret2y": -12.13,
      "ret3y": -17.88
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.528,
      "ret1w": -0.18,
      "ret1m": 1.29,
      "ret3m": 5.36,
      "ret6m": 10.0,
      "ret1y": 10.58,
      "ret2y": 6.61,
      "ret3y": 16.01
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1877,
      "ret1w": 0.18,
      "ret1m": 0.04,
      "ret3m": -0.47,
      "ret6m": -8.78,
      "ret1y": -8.28,
      "ret2y": 0.92,
      "ret3y": 28.82
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9783,
      "ret1w": 1.19,
      "ret1m": 0.3,
      "ret3m": 2.79,
      "ret6m": -21.05,
      "ret1y": -30.34,
      "ret2y": -15.5,
      "ret3y": 4.97
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0419,
      "ret1w": 1.19,
      "ret1m": 0.31,
      "ret3m": 2.83,
      "ret6m": -20.97,
      "ret1y": -30.19,
      "ret2y": -15.17,
      "ret3y": 5.81
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0289,
      "ret1w": -0.08,
      "ret1m": 0.19,
      "ret3m": -1.08,
      "ret6m": -4.48,
      "ret1y": -7.59,
      "ret2y": -4.56,
      "ret3y": -0.28
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0051,
      "ret1w": -0.09,
      "ret1m": 0.19,
      "ret3m": -1.03,
      "ret6m": -4.35,
      "ret1y": -7.32,
      "ret2y": -4.0,
      "ret3y": 0.91
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7218,
      "ret1w": 0.08,
      "ret1m": 1.58,
      "ret3m": 1.89,
      "ret6m": 3.0,
      "ret1y": -2.23,
      "ret2y": -9.4,
      "ret3y": 1.56
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7412,
      "ret1w": 0.09,
      "ret1m": 1.6,
      "ret3m": 1.95,
      "ret6m": 3.13,
      "ret1y": -1.97,
      "ret2y": -8.93,
      "ret3y": 2.59
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.9574,
      "ret1w": 0.81,
      "ret1m": -0.48,
      "ret3m": -0.25,
      "ret6m": -30.24,
      "ret1y": -39.4,
      "ret2y": -0.32,
      "ret3y": 69.74
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2595,
      "ret1w": -0.03,
      "ret1m": -0.22,
      "ret3m": -2.2,
      "ret6m": -6.25,
      "ret1y": -12.64,
      "ret2y": 5.25,
      "ret3y": 43.97
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6893,
      "ret1w": 0.33,
      "ret1m": -0.01,
      "ret3m": -3.16,
      "ret6m": -2.32,
      "ret1y": -17.02,
      "ret2y": -16.36,
      "ret3y": -4.4
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.8013,
      "ret1w": 0.77,
      "ret1m": -0.86,
      "ret3m": -3.84,
      "ret6m": -4.11,
      "ret1y": -14.59,
      "ret2y": 23.35,
      "ret3y": 81.01
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4456,
      "ret1w": 0.86,
      "ret1m": -1.2,
      "ret3m": -1.44,
      "ret6m": -10.83,
      "ret1y": -22.37,
      "ret2y": -2.92,
      "ret3y": 20.43
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4546,
      "ret1w": 0.87,
      "ret1m": -1.22,
      "ret3m": -1.43,
      "ret6m": -10.74,
      "ret1y": -22.22,
      "ret2y": -2.53,
      "ret3y": 21.39
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2626,
      "ret1w": 0.24,
      "ret1m": 0.18,
      "ret3m": 0.49,
      "ret6m": -1.09,
      "ret1y": -1.03,
      "ret2y": -1.95,
      "ret3y": -0.5
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0871,
      "ret1w": -0.05,
      "ret1m": 1.56,
      "ret3m": 3.05,
      "ret6m": -1.66,
      "ret1y": -0.97,
      "ret2y": -7.37,
      "ret3y": 3.71
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合A",
      "type": "混合型",
      "nav": 1.1686,
      "ret1w": -0.24,
      "ret1m": 0.15,
      "ret3m": 0.25,
      "ret6m": -14.61,
      "ret1y": -27.82,
      "ret2y": -22.66,
      "ret3y": -18.71
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.7064,
      "ret1w": 0.47,
      "ret1m": 0.18,
      "ret3m": 0.51,
      "ret6m": -8.74,
      "ret1y": -11.76,
      "ret2y": -3.87,
      "ret3y": 23.44
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.176,
      "ret1w": 0.69,
      "ret1m": -0.73,
      "ret3m": -1.32,
      "ret6m": -33.46,
      "ret1y": -50.02,
      "ret2y": -5.43,
      "ret3y": 76.05
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.6081,
      "ret1w": 0.34,
      "ret1m": 1.04,
      "ret3m": 2.12,
      "ret6m": 6.17,
      "ret1y": 8.99,
      "ret2y": 9.75,
      "ret3y": 7.95
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.5043,
      "ret1w": 0.5,
      "ret1m": 0.1,
      "ret3m": -8.54,
      "ret6m": -16.2,
      "ret1y": -36.33,
      "ret2y": -9.43,
      "ret3y": -18.74
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 8.644,
      "ret1w": 1.36,
      "ret1m": -0.96,
      "ret3m": -2.04,
      "ret6m": -41.5,
      "ret1y": -50.35,
      "ret2y": 9.56,
      "ret3y": 96.99
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.042,
      "ret1w": -0.1,
      "ret1m": -0.16,
      "ret3m": -0.68,
      "ret6m": -2.1,
      "ret1y": -3.58,
      "ret2y": -1.4,
      "ret3y": 0.83
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.0899,
      "ret1w": -0.08,
      "ret1m": -0.15,
      "ret3m": -0.66,
      "ret6m": -2.08,
      "ret1y": -3.49,
      "ret2y": -1.19,
      "ret3y": 1.45
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0688,
      "ret1w": 0.01,
      "ret1m": 0.07,
      "ret3m": 0.2,
      "ret6m": 0.36,
      "ret1y": 0.7,
      "ret2y": 1.59,
      "ret3y": 2.46
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.103,
      "ret1w": 0.0,
      "ret1m": 0.04,
      "ret3m": 0.13,
      "ret6m": 0.34,
      "ret1y": 0.68,
      "ret2y": 1.53,
      "ret3y": 3.61
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1131,
      "ret1w": 0.01,
      "ret1m": 0.04,
      "ret3m": 0.14,
      "ret6m": 0.39,
      "ret1y": 0.78,
      "ret2y": 1.74,
      "ret3y": 4.04
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0808,
      "ret1w": 0.03,
      "ret1m": 0.12,
      "ret3m": 0.28,
      "ret6m": 0.41,
      "ret1y": 0.77,
      "ret2y": 1.63,
      "ret3y": 2.29
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0962,
      "ret1w": 0.03,
      "ret1m": 0.13,
      "ret3m": 0.3,
      "ret6m": 0.49,
      "ret1y": 0.92,
      "ret2y": 1.93,
      "ret3y": 2.94
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 1.0017,
      "ret1w": 0.09,
      "ret1m": -0.02,
      "ret3m": -0.01,
      "ret6m": -5.13,
      "ret1y": -8.36,
      "ret2y": -0.87,
      "ret3y": 3.08
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1523,
      "ret1w": 0.09,
      "ret1m": 0.17,
      "ret3m": -0.31,
      "ret6m": -4.7,
      "ret1y": -8.31,
      "ret2y": -3.72,
      "ret3y": -2.23
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0092,
      "ret1w": 0.09,
      "ret1m": -0.01,
      "ret3m": 0.03,
      "ret6m": -5.03,
      "ret1y": -8.17,
      "ret2y": -0.48,
      "ret3y": 3.92
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.045,
      "ret1w": 0.0,
      "ret1m": 0.06,
      "ret3m": 0.06,
      "ret6m": 0.22,
      "ret1y": 0.61,
      "ret2y": 1.59,
      "ret3y": 3.2
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0977,
      "ret1w": 0.26,
      "ret1m": 0.3,
      "ret3m": 0.35,
      "ret6m": -5.85,
      "ret1y": -8.88,
      "ret2y": -6.89,
      "ret3y": -1.33
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.2025,
      "ret1w": -0.03,
      "ret1m": 0.17,
      "ret3m": 0.09,
      "ret6m": -0.56,
      "ret1y": -2.0,
      "ret2y": 0.96,
      "ret3y": 8.67
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1205,
      "ret1w": 0.1,
      "ret1m": 0.18,
      "ret3m": 0.3,
      "ret6m": -1.27,
      "ret1y": -3.12,
      "ret2y": 0.86,
      "ret3y": 6.22
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1921,
      "ret1w": 0.09,
      "ret1m": 0.18,
      "ret3m": 0.34,
      "ret6m": -1.17,
      "ret1y": -2.93,
      "ret2y": 1.26,
      "ret3y": 7.1
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.672,
      "ret1w": -1.12,
      "ret1m": -1.99,
      "ret3m": -10.54,
      "ret6m": -27.15,
      "ret1y": -36.33,
      "ret2y": 19.86,
      "ret3y": 60.46
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.7351,
      "ret1w": -0.62,
      "ret1m": -2.2,
      "ret3m": -6.07,
      "ret6m": -7.77,
      "ret1y": -6.27,
      "ret2y": -2.54,
      "ret3y": 16.25
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.6054,
      "ret1w": 0.16,
      "ret1m": 1.22,
      "ret3m": -1.94,
      "ret6m": -10.89,
      "ret1y": -20.99,
      "ret2y": -11.8,
      "ret3y": 14.08
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 1.9999,
      "ret1w": -0.7,
      "ret1m": -1.64,
      "ret3m": -6.72,
      "ret6m": -15.25,
      "ret1y": -13.82,
      "ret2y": -1.63,
      "ret3y": 17.41
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.9289,
      "ret1w": 0.16,
      "ret1m": 0.61,
      "ret3m": 1.3,
      "ret6m": 0.29,
      "ret1y": -1.47,
      "ret2y": -4.5,
      "ret3y": -2.32
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.0351,
      "ret1w": -1.31,
      "ret1m": -2.36,
      "ret3m": -10.3,
      "ret6m": -20.67,
      "ret1y": -29.26,
      "ret2y": 5.82,
      "ret3y": 32.5
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.098,
      "ret1w": -0.65,
      "ret1m": -2.73,
      "ret3m": -7.14,
      "ret6m": -10.15,
      "ret1y": -11.07,
      "ret2y": -7.47,
      "ret3y": 1.44
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.762,
      "ret1w": 1.46,
      "ret1m": 1.6,
      "ret3m": -1.17,
      "ret6m": -18.15,
      "ret1y": -14.77,
      "ret2y": -31.6,
      "ret3y": -17.62
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.0676,
      "ret1w": 0.33,
      "ret1m": -2.41,
      "ret3m": -10.94,
      "ret6m": -25.93,
      "ret1y": -31.4,
      "ret2y": 17.01,
      "ret3y": 73.65
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.3524,
      "ret1w": -1.67,
      "ret1m": -5.99,
      "ret3m": -9.23,
      "ret6m": -15.49,
      "ret1y": -9.22,
      "ret2y": 3.39,
      "ret3y": 35.13
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4518,
      "ret1w": -0.27,
      "ret1m": -2.45,
      "ret3m": -6.91,
      "ret6m": -16.37,
      "ret1y": -15.31,
      "ret2y": 1.32,
      "ret3y": 28.52
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1048,
      "ret1w": 0.11,
      "ret1m": -2.63,
      "ret3m": -6.57,
      "ret6m": -15.09,
      "ret1y": -17.41,
      "ret2y": -5.63,
      "ret3y": 12.34
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.276,
      "ret1w": 0.16,
      "ret1m": -1.09,
      "ret3m": -1.85,
      "ret6m": 0.63,
      "ret1y": -4.78,
      "ret2y": 5.02,
      "ret3y": -8.0
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.747,
      "ret1w": -1.36,
      "ret1m": -2.73,
      "ret3m": -5.52,
      "ret6m": -14.74,
      "ret1y": -14.15,
      "ret2y": -18.82,
      "ret3y": 22.37
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 4.9383,
      "ret1w": -0.75,
      "ret1m": -1.07,
      "ret3m": -7.44,
      "ret6m": -19.52,
      "ret1y": -26.19,
      "ret2y": 6.68,
      "ret3y": 22.02
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0169,
      "ret1w": 0.09,
      "ret1m": 0.28,
      "ret3m": 0.43,
      "ret6m": 0.84,
      "ret1y": 1.41,
      "ret2y": 2.93,
      "ret3y": 3.46
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0046,
      "ret1w": 0.09,
      "ret1m": 0.28,
      "ret3m": 0.44,
      "ret6m": 0.88,
      "ret1y": 1.43,
      "ret2y": 2.98,
      "ret3y": 3.62
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.199,
      "ret1w": 0.0,
      "ret1m": -0.17,
      "ret3m": -0.5,
      "ret6m": -12.48,
      "ret1y": -22.94,
      "ret2y": -14.42,
      "ret3y": -1.4
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.213,
      "ret1w": 0.32,
      "ret1m": 0.14,
      "ret3m": -1.51,
      "ret6m": -18.82,
      "ret1y": -27.87,
      "ret2y": -16.36,
      "ret3y": 3.99
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.379,
      "ret1w": -0.27,
      "ret1m": -0.88,
      "ret3m": -2.01,
      "ret6m": -16.06,
      "ret1y": -21.38,
      "ret2y": -9.62,
      "ret3y": 29.73
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数C",
      "type": "指数型",
      "nav": 1.8207,
      "ret1w": 0.09,
      "ret1m": -0.54,
      "ret3m": -0.61,
      "ret6m": -12.98,
      "ret1y": -17.99,
      "ret2y": -6.44,
      "ret3y": 6.79
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数A",
      "type": "指数型",
      "nav": 1.875,
      "ret1w": 0.09,
      "ret1m": -0.53,
      "ret3m": -0.57,
      "ret6m": -12.89,
      "ret1y": -17.82,
      "ret2y": -6.07,
      "ret3y": 7.65
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.7089,
      "ret1w": 0.51,
      "ret1m": 0.64,
      "ret3m": 1.44,
      "ret6m": -12.53,
      "ret1y": -20.86,
      "ret2y": -6.79,
      "ret3y": 10.74
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5734,
      "ret1w": -0.16,
      "ret1m": -0.58,
      "ret3m": -0.64,
      "ret6m": -9.65,
      "ret1y": -16.82,
      "ret2y": -10.45,
      "ret3y": 4.21
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4561,
      "ret1w": 0.35,
      "ret1m": 0.71,
      "ret3m": 1.41,
      "ret6m": -6.04,
      "ret1y": -11.18,
      "ret2y": -0.94,
      "ret3y": 20.84
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4645,
      "ret1w": 0.36,
      "ret1m": -0.88,
      "ret3m": -2.02,
      "ret6m": -22.53,
      "ret1y": -34.0,
      "ret2y": -17.23,
      "ret3y": 7.26
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.983,
      "ret1w": -0.44,
      "ret1m": -0.54,
      "ret3m": -0.66,
      "ret6m": -5.76,
      "ret1y": -6.32,
      "ret2y": -9.41,
      "ret3y": 5.24
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4497,
      "ret1w": -0.36,
      "ret1m": -2.25,
      "ret3m": -3.28,
      "ret6m": -4.09,
      "ret1y": -1.51,
      "ret2y": 3.84,
      "ret3y": 24.91
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.0347,
      "ret1w": -1.35,
      "ret1m": -1.92,
      "ret3m": -6.73,
      "ret6m": -10.81,
      "ret1y": -12.59,
      "ret2y": -2.36,
      "ret3y": 8.67
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.1633,
      "ret1w": 0.33,
      "ret1m": 0.25,
      "ret3m": -1.53,
      "ret6m": -18.63,
      "ret1y": -29.63,
      "ret2y": -17.66,
      "ret3y": 2.25
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9442,
      "ret1w": -0.82,
      "ret1m": 0.43,
      "ret3m": -4.21,
      "ret6m": -18.74,
      "ret1y": -24.92,
      "ret2y": -13.96,
      "ret3y": 5.58
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9478,
      "ret1w": -0.82,
      "ret1m": 0.43,
      "ret3m": -4.19,
      "ret6m": -18.58,
      "ret1y": -24.66,
      "ret2y": -13.86,
      "ret3y": 5.28
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2069,
      "ret1w": 0.27,
      "ret1m": 0.84,
      "ret3m": -0.68,
      "ret6m": -11.66,
      "ret1y": -20.3,
      "ret2y": -12.43,
      "ret3y": 5.2
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2359,
      "ret1w": 0.27,
      "ret1m": 0.85,
      "ret3m": -0.65,
      "ret6m": -11.57,
      "ret1y": -20.14,
      "ret2y": -12.08,
      "ret3y": 6.05
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.6997,
      "ret1w": -1.05,
      "ret1m": 1.05,
      "ret3m": 2.1,
      "ret6m": -13.38,
      "ret1y": -25.75,
      "ret2y": -10.59,
      "ret3y": 17.08
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1543,
      "ret1w": -0.03,
      "ret1m": 0.0,
      "ret3m": 0.0,
      "ret6m": -0.66,
      "ret1y": -1.41,
      "ret2y": 0.7,
      "ret3y": 3.56
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.175,
      "ret1w": -0.03,
      "ret1m": 0.0,
      "ret3m": 0.03,
      "ret6m": -0.59,
      "ret1y": -1.26,
      "ret2y": 1.0,
      "ret3y": 4.19
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0898,
      "ret1w": 0.01,
      "ret1m": 0.06,
      "ret3m": 0.23,
      "ret6m": 0.44,
      "ret1y": 0.85,
      "ret2y": 1.9,
      "ret3y": 3.05
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4121,
      "ret1w": 0.01,
      "ret1m": 0.07,
      "ret3m": 0.16,
      "ret6m": 0.18,
      "ret1y": 0.3,
      "ret2y": 0.63,
      "ret3y": 2.75
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4661,
      "ret1w": 0.01,
      "ret1m": 0.08,
      "ret3m": 0.19,
      "ret6m": 0.28,
      "ret1y": 0.5,
      "ret2y": 1.04,
      "ret3y": 3.58
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.8275,
      "ret1w": 0.44,
      "ret1m": -0.57,
      "ret3m": -1.29,
      "ret6m": -13.45,
      "ret1y": -15.06,
      "ret2y": 5.1,
      "ret3y": 25.46
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9707,
      "ret1w": 0.37,
      "ret1m": -1.03,
      "ret3m": -3.11,
      "ret6m": -20.41,
      "ret1y": -23.72,
      "ret2y": -14.52,
      "ret3y": 1.17
    }
  ],
  "fundHistories": {
    "671030": [
      {
        "date": "2026-11-18",
        "nav": 3.6062
      },
      {
        "date": "2026-11-19",
        "nav": 3.5039
      },
      {
        "date": "2026-11-20",
        "nav": 3.2803
      },
      {
        "date": "2026-11-23",
        "nav": 3.5559
      },
      {
        "date": "2026-11-24",
        "nav": 3.6161
      },
      {
        "date": "2026-11-25",
        "nav": 3.3638
      },
      {
        "date": "2026-11-26",
        "nav": 3.2983
      },
      {
        "date": "2026-11-27",
        "nav": 3.7025
      },
      {
        "date": "2026-11-30",
        "nav": 4.0292
      },
      {
        "date": "2026-12-01",
        "nav": 3.986
      },
      {
        "date": "2026-12-02",
        "nav": 4.029
      },
      {
        "date": "2026-12-03",
        "nav": 3.9403
      },
      {
        "date": "2026-12-04",
        "nav": 3.8701
      },
      {
        "date": "2026-12-07",
        "nav": 3.7323
      },
      {
        "date": "2026-12-08",
        "nav": 3.9109
      },
      {
        "date": "2026-12-09",
        "nav": 3.9718
      },
      {
        "date": "2026-12-10",
        "nav": 3.9872
      },
      {
        "date": "2026-12-11",
        "nav": 3.9417
      },
      {
        "date": "2026-12-14",
        "nav": 3.9328
      },
      {
        "date": "2026-12-15",
        "nav": 4.0143
      }
    ],
    "580008": [
      {
        "date": "2026-11-18",
        "nav": 2.6008
      },
      {
        "date": "2026-11-19",
        "nav": 2.6355
      },
      {
        "date": "2026-11-20",
        "nav": 2.5789
      },
      {
        "date": "2026-11-23",
        "nav": 2.6229
      },
      {
        "date": "2026-11-24",
        "nav": 2.6493
      },
      {
        "date": "2026-11-25",
        "nav": 2.5594
      },
      {
        "date": "2026-11-26",
        "nav": 2.5757
      },
      {
        "date": "2026-11-27",
        "nav": 2.8603
      },
      {
        "date": "2026-11-30",
        "nav": 2.9793
      },
      {
        "date": "2026-12-01",
        "nav": 2.8877
      },
      {
        "date": "2026-12-02",
        "nav": 2.9113
      },
      {
        "date": "2026-12-03",
        "nav": 2.8784
      },
      {
        "date": "2026-12-04",
        "nav": 2.7487
      },
      {
        "date": "2026-12-07",
        "nav": 2.6621
      },
      {
        "date": "2026-12-08",
        "nav": 2.7131
      },
      {
        "date": "2026-12-09",
        "nav": 2.694
      },
      {
        "date": "2026-12-10",
        "nav": 2.7169
      },
      {
        "date": "2026-12-11",
        "nav": 2.6485
      },
      {
        "date": "2026-12-14",
        "nav": 2.6591
      },
      {
        "date": "2026-12-15",
        "nav": 2.6837
      }
    ],
    "540010": [
      {
        "date": "2026-11-18",
        "nav": 2.9506
      },
      {
        "date": "2026-11-19",
        "nav": 2.9648
      },
      {
        "date": "2026-11-20",
        "nav": 2.7862
      },
      {
        "date": "2026-11-23",
        "nav": 2.9703
      },
      {
        "date": "2026-11-24",
        "nav": 2.9625
      },
      {
        "date": "2026-11-25",
        "nav": 2.9003
      },
      {
        "date": "2026-11-26",
        "nav": 2.9532
      },
      {
        "date": "2026-11-27",
        "nav": 3.4732
      },
      {
        "date": "2026-11-30",
        "nav": 3.7633
      },
      {
        "date": "2026-12-01",
        "nav": 3.6612
      },
      {
        "date": "2026-12-02",
        "nav": 3.7293
      },
      {
        "date": "2026-12-03",
        "nav": 3.7429
      },
      {
        "date": "2026-12-04",
        "nav": 3.4916
      },
      {
        "date": "2026-12-07",
        "nav": 3.2982
      },
      {
        "date": "2026-12-08",
        "nav": 3.3675
      },
      {
        "date": "2026-12-09",
        "nav": 3.3412
      },
      {
        "date": "2026-12-10",
        "nav": 3.4084
      },
      {
        "date": "2026-12-11",
        "nav": 3.2984
      },
      {
        "date": "2026-12-14",
        "nav": 3.3253
      },
      {
        "date": "2026-12-15",
        "nav": 3.3973
      }
    ],
    "540009": [
      {
        "date": "2026-11-18",
        "nav": 0.7734
      },
      {
        "date": "2026-11-19",
        "nav": 0.7744
      },
      {
        "date": "2026-11-20",
        "nav": 0.7701
      },
      {
        "date": "2026-11-23",
        "nav": 0.7718
      },
      {
        "date": "2026-11-24",
        "nav": 0.7724
      },
      {
        "date": "2026-11-25",
        "nav": 0.7685
      },
      {
        "date": "2026-11-26",
        "nav": 0.7611
      },
      {
        "date": "2026-11-27",
        "nav": 0.7606
      },
      {
        "date": "2026-11-30",
        "nav": 0.7615
      },
      {
        "date": "2026-12-01",
        "nav": 0.763
      },
      {
        "date": "2026-12-02",
        "nav": 0.7674
      },
      {
        "date": "2026-12-03",
        "nav": 0.7688
      },
      {
        "date": "2026-12-04",
        "nav": 0.7786
      },
      {
        "date": "2026-12-07",
        "nav": 0.8033
      },
      {
        "date": "2026-12-08",
        "nav": 0.8024
      },
      {
        "date": "2026-12-09",
        "nav": 0.7936
      },
      {
        "date": "2026-12-10",
        "nav": 0.8098
      },
      {
        "date": "2026-12-11",
        "nav": 0.8183
      },
      {
        "date": "2026-12-14",
        "nav": 0.8192
      },
      {
        "date": "2026-12-15",
        "nav": 0.8175
      }
    ],
    "540008": [
      {
        "date": "2026-11-18",
        "nav": 1.8468
      },
      {
        "date": "2026-11-19",
        "nav": 1.8557
      },
      {
        "date": "2026-11-20",
        "nav": 1.8074
      },
      {
        "date": "2026-11-23",
        "nav": 1.8206
      },
      {
        "date": "2026-11-24",
        "nav": 1.8111
      },
      {
        "date": "2026-11-25",
        "nav": 1.7599
      },
      {
        "date": "2026-11-26",
        "nav": 1.7269
      },
      {
        "date": "2026-11-27",
        "nav": 1.8135
      },
      {
        "date": "2026-11-30",
        "nav": 1.8464
      },
      {
        "date": "2026-12-01",
        "nav": 1.8163
      },
      {
        "date": "2026-12-02",
        "nav": 1.8116
      },
      {
        "date": "2026-12-03",
        "nav": 1.8099
      },
      {
        "date": "2026-12-04",
        "nav": 1.7573
      },
      {
        "date": "2026-12-07",
        "nav": 1.7475
      },
      {
        "date": "2026-12-08",
        "nav": 1.7746
      },
      {
        "date": "2026-12-09",
        "nav": 1.7611
      },
      {
        "date": "2026-12-10",
        "nav": 1.7757
      },
      {
        "date": "2026-12-11",
        "nav": 1.7755
      },
      {
        "date": "2026-12-14",
        "nav": 1.8219
      },
      {
        "date": "2026-12-15",
        "nav": 1.8182
      }
    ],
    "540007": [
      {
        "date": "2026-11-18",
        "nav": 2.5156
      },
      {
        "date": "2026-11-19",
        "nav": 2.5167
      },
      {
        "date": "2026-11-20",
        "nav": 2.4252
      },
      {
        "date": "2026-11-23",
        "nav": 2.4621
      },
      {
        "date": "2026-11-24",
        "nav": 2.4492
      },
      {
        "date": "2026-11-25",
        "nav": 2.3769
      },
      {
        "date": "2026-11-26",
        "nav": 2.3397
      },
      {
        "date": "2026-11-27",
        "nav": 2.4216
      },
      {
        "date": "2026-11-30",
        "nav": 2.4522
      },
      {
        "date": "2026-12-01",
        "nav": 2.4343
      },
      {
        "date": "2026-12-02",
        "nav": 2.4291
      },
      {
        "date": "2026-12-03",
        "nav": 2.4355
      },
      {
        "date": "2026-12-04",
        "nav": 2.3804
      },
      {
        "date": "2026-12-07",
        "nav": 2.3776
      },
      {
        "date": "2026-12-08",
        "nav": 2.4552
      },
      {
        "date": "2026-12-09",
        "nav": 2.4401
      },
      {
        "date": "2026-12-10",
        "nav": 2.4618
      },
      {
        "date": "2026-12-11",
        "nav": 2.4921
      },
      {
        "date": "2026-12-14",
        "nav": 2.5315
      },
      {
        "date": "2026-12-15",
        "nav": 2.5276
      }
    ],
    "540006": [
      {
        "date": "2026-11-18",
        "nav": 5.2812
      },
      {
        "date": "2026-11-19",
        "nav": 5.2733
      },
      {
        "date": "2026-11-20",
        "nav": 5.1939
      },
      {
        "date": "2026-11-23",
        "nav": 5.2054
      },
      {
        "date": "2026-11-24",
        "nav": 5.2144
      },
      {
        "date": "2026-11-25",
        "nav": 5.1185
      },
      {
        "date": "2026-11-26",
        "nav": 5.1066
      },
      {
        "date": "2026-11-27",
        "nav": 5.3181
      },
      {
        "date": "2026-11-30",
        "nav": 5.3586
      },
      {
        "date": "2026-12-01",
        "nav": 5.3266
      },
      {
        "date": "2026-12-02",
        "nav": 5.2649
      },
      {
        "date": "2026-12-03",
        "nav": 5.2572
      },
      {
        "date": "2026-12-04",
        "nav": 5.1452
      },
      {
        "date": "2026-12-07",
        "nav": 5.1825
      },
      {
        "date": "2026-12-08",
        "nav": 5.2179
      },
      {
        "date": "2026-12-09",
        "nav": 5.1796
      },
      {
        "date": "2026-12-10",
        "nav": 5.2359
      },
      {
        "date": "2026-12-11",
        "nav": 5.2446
      },
      {
        "date": "2026-12-14",
        "nav": 5.2838
      },
      {
        "date": "2026-12-15",
        "nav": 5.2932
      }
    ],
    "519975": [
      {
        "date": "2026-11-18",
        "nav": 1.579
      },
      {
        "date": "2026-11-19",
        "nav": 1.562
      },
      {
        "date": "2026-11-20",
        "nav": 1.493
      },
      {
        "date": "2026-11-23",
        "nav": 1.541
      },
      {
        "date": "2026-11-24",
        "nav": 1.536
      },
      {
        "date": "2026-11-25",
        "nav": 1.468
      },
      {
        "date": "2026-11-26",
        "nav": 1.46
      },
      {
        "date": "2026-11-27",
        "nav": 1.577
      },
      {
        "date": "2026-11-30",
        "nav": 1.647
      },
      {
        "date": "2026-12-01",
        "nav": 1.643
      },
      {
        "date": "2026-12-02",
        "nav": 1.661
      },
      {
        "date": "2026-12-03",
        "nav": 1.668
      },
      {
        "date": "2026-12-04",
        "nav": 1.599
      },
      {
        "date": "2026-12-07",
        "nav": 1.579
      },
      {
        "date": "2026-12-08",
        "nav": 1.627
      },
      {
        "date": "2026-12-09",
        "nav": 1.611
      },
      {
        "date": "2026-12-10",
        "nav": 1.633
      },
      {
        "date": "2026-12-11",
        "nav": 1.624
      },
      {
        "date": "2026-12-14",
        "nav": 1.646
      },
      {
        "date": "2026-12-15",
        "nav": 1.66
      }
    ],
    "519965": [
      {
        "date": "2026-11-18",
        "nav": 1.078
      },
      {
        "date": "2026-11-19",
        "nav": 1.0782
      },
      {
        "date": "2026-11-20",
        "nav": 1.0475
      },
      {
        "date": "2026-11-23",
        "nav": 1.0684
      },
      {
        "date": "2026-11-24",
        "nav": 1.0671
      },
      {
        "date": "2026-11-25",
        "nav": 1.0324
      },
      {
        "date": "2026-11-26",
        "nav": 1.0339
      },
      {
        "date": "2026-11-27",
        "nav": 1.1075
      },
      {
        "date": "2026-11-30",
        "nav": 1.1462
      },
      {
        "date": "2026-12-01",
        "nav": 1.1406
      },
      {
        "date": "2026-12-02",
        "nav": 1.1492
      },
      {
        "date": "2026-12-03",
        "nav": 1.1489
      },
      {
        "date": "2026-12-04",
        "nav": 1.1066
      },
      {
        "date": "2026-12-07",
        "nav": 1.0938
      },
      {
        "date": "2026-12-08",
        "nav": 1.1159
      },
      {
        "date": "2026-12-09",
        "nav": 1.1047
      },
      {
        "date": "2026-12-10",
        "nav": 1.1156
      },
      {
        "date": "2026-12-11",
        "nav": 1.1053
      },
      {
        "date": "2026-12-14",
        "nav": 1.1096
      },
      {
        "date": "2026-12-15",
        "nav": 1.1143
      }
    ],
    "519935": [
      {
        "date": "2026-11-18",
        "nav": 2.463
      },
      {
        "date": "2026-11-19",
        "nav": 2.465
      },
      {
        "date": "2026-11-20",
        "nav": 2.395
      },
      {
        "date": "2026-11-23",
        "nav": 2.416
      },
      {
        "date": "2026-11-24",
        "nav": 2.425
      },
      {
        "date": "2026-11-25",
        "nav": 2.348
      },
      {
        "date": "2026-11-26",
        "nav": 2.354
      },
      {
        "date": "2026-11-27",
        "nav": 2.5
      },
      {
        "date": "2026-11-30",
        "nav": 2.608
      },
      {
        "date": "2026-12-01",
        "nav": 2.56
      },
      {
        "date": "2026-12-02",
        "nav": 2.597
      },
      {
        "date": "2026-12-03",
        "nav": 2.562
      },
      {
        "date": "2026-12-04",
        "nav": 2.49
      },
      {
        "date": "2026-12-07",
        "nav": 2.441
      },
      {
        "date": "2026-12-08",
        "nav": 2.492
      },
      {
        "date": "2026-12-09",
        "nav": 2.453
      },
      {
        "date": "2026-12-10",
        "nav": 2.467
      },
      {
        "date": "2026-12-11",
        "nav": 2.433
      },
      {
        "date": "2026-12-14",
        "nav": 2.449
      },
      {
        "date": "2026-12-15",
        "nav": 2.485
      }
    ],
    "519714": [
      {
        "date": "2026-11-18",
        "nav": 1.166
      },
      {
        "date": "2026-11-19",
        "nav": 1.167
      },
      {
        "date": "2026-11-20",
        "nav": 1.144
      },
      {
        "date": "2026-11-23",
        "nav": 1.154
      },
      {
        "date": "2026-11-24",
        "nav": 1.15
      },
      {
        "date": "2026-11-25",
        "nav": 1.146
      },
      {
        "date": "2026-11-26",
        "nav": 1.14
      },
      {
        "date": "2026-11-27",
        "nav": 1.156
      },
      {
        "date": "2026-11-30",
        "nav": 1.161
      },
      {
        "date": "2026-12-01",
        "nav": 1.159
      },
      {
        "date": "2026-12-02",
        "nav": 1.168
      },
      {
        "date": "2026-12-03",
        "nav": 1.173
      },
      {
        "date": "2026-12-04",
        "nav": 1.185
      },
      {
        "date": "2026-12-07",
        "nav": 1.222
      },
      {
        "date": "2026-12-08",
        "nav": 1.222
      },
      {
        "date": "2026-12-09",
        "nav": 1.208
      },
      {
        "date": "2026-12-10",
        "nav": 1.231
      },
      {
        "date": "2026-12-11",
        "nav": 1.234
      },
      {
        "date": "2026-12-14",
        "nav": 1.242
      },
      {
        "date": "2026-12-15",
        "nav": 1.233
      }
    ],
    "519673": [
      {
        "date": "2026-11-18",
        "nav": 2.142
      },
      {
        "date": "2026-11-19",
        "nav": 2.097
      },
      {
        "date": "2026-11-20",
        "nav": 1.982
      },
      {
        "date": "2026-11-23",
        "nav": 2.041
      },
      {
        "date": "2026-11-24",
        "nav": 2.009
      },
      {
        "date": "2026-11-25",
        "nav": 1.959
      },
      {
        "date": "2026-11-26",
        "nav": 1.917
      },
      {
        "date": "2026-11-27",
        "nav": 2.052
      },
      {
        "date": "2026-11-30",
        "nav": 2.099
      },
      {
        "date": "2026-12-01",
        "nav": 2.073
      },
      {
        "date": "2026-12-02",
        "nav": 2.089
      },
      {
        "date": "2026-12-03",
        "nav": 2.107
      },
      {
        "date": "2026-12-04",
        "nav": 2.028
      },
      {
        "date": "2026-12-07",
        "nav": 2.042
      },
      {
        "date": "2026-12-08",
        "nav": 2.101
      },
      {
        "date": "2026-12-09",
        "nav": 2.077
      },
      {
        "date": "2026-12-10",
        "nav": 2.117
      },
      {
        "date": "2026-12-11",
        "nav": 2.122
      },
      {
        "date": "2026-12-14",
        "nav": 2.136
      },
      {
        "date": "2026-12-15",
        "nav": 2.117
      }
    ],
    "519606": [
      {
        "date": "2026-11-18",
        "nav": 1.2087
      },
      {
        "date": "2026-11-19",
        "nav": 1.232
      },
      {
        "date": "2026-11-20",
        "nav": 1.1889
      },
      {
        "date": "2026-11-23",
        "nav": 1.1803
      },
      {
        "date": "2026-11-24",
        "nav": 1.1991
      },
      {
        "date": "2026-11-25",
        "nav": 1.1101
      },
      {
        "date": "2026-11-26",
        "nav": 1.095
      },
      {
        "date": "2026-11-27",
        "nav": 1.2781
      },
      {
        "date": "2026-11-30",
        "nav": 1.4082
      },
      {
        "date": "2026-12-01",
        "nav": 1.3512
      },
      {
        "date": "2026-12-02",
        "nav": 1.3822
      },
      {
        "date": "2026-12-03",
        "nav": 1.3703
      },
      {
        "date": "2026-12-04",
        "nav": 1.3456
      },
      {
        "date": "2026-12-07",
        "nav": 1.3167
      },
      {
        "date": "2026-12-08",
        "nav": 1.3475
      },
      {
        "date": "2026-12-09",
        "nav": 1.3536
      },
      {
        "date": "2026-12-10",
        "nav": 1.3835
      },
      {
        "date": "2026-12-11",
        "nav": 1.3404
      },
      {
        "date": "2026-12-14",
        "nav": 1.3135
      },
      {
        "date": "2026-12-15",
        "nav": 1.3619
      }
    ],
    "519193": [
      {
        "date": "2026-11-18",
        "nav": 1.895
      },
      {
        "date": "2026-11-19",
        "nav": 1.8957
      },
      {
        "date": "2026-11-20",
        "nav": 1.8781
      },
      {
        "date": "2026-11-23",
        "nav": 1.8698
      },
      {
        "date": "2026-11-24",
        "nav": 1.869
      },
      {
        "date": "2026-11-25",
        "nav": 1.8692
      },
      {
        "date": "2026-11-26",
        "nav": 1.8551
      },
      {
        "date": "2026-11-27",
        "nav": 1.8694
      },
      {
        "date": "2026-11-30",
        "nav": 1.8765
      },
      {
        "date": "2026-12-01",
        "nav": 1.8788
      },
      {
        "date": "2026-12-02",
        "nav": 1.8833
      },
      {
        "date": "2026-12-03",
        "nav": 1.8815
      },
      {
        "date": "2026-12-04",
        "nav": 1.8945
      },
      {
        "date": "2026-12-07",
        "nav": 1.9337
      },
      {
        "date": "2026-12-08",
        "nav": 1.9331
      },
      {
        "date": "2026-12-09",
        "nav": 1.9243
      },
      {
        "date": "2026-12-10",
        "nav": 1.9499
      },
      {
        "date": "2026-12-11",
        "nav": 1.9584
      },
      {
        "date": "2026-12-14",
        "nav": 1.9681
      },
      {
        "date": "2026-12-15",
        "nav": 1.9492
      }
    ],
    "501219": [
      {
        "date": "2026-11-18",
        "nav": 1.3631
      },
      {
        "date": "2026-11-19",
        "nav": 1.3531
      },
      {
        "date": "2026-11-20",
        "nav": 1.3051
      },
      {
        "date": "2026-11-23",
        "nav": 1.3294
      },
      {
        "date": "2026-11-24",
        "nav": 1.3283
      },
      {
        "date": "2026-11-25",
        "nav": 1.2836
      },
      {
        "date": "2026-11-26",
        "nav": 1.2851
      },
      {
        "date": "2026-11-27",
        "nav": 1.3695
      },
      {
        "date": "2026-11-30",
        "nav": 1.423
      },
      {
        "date": "2026-12-01",
        "nav": 1.4218
      },
      {
        "date": "2026-12-02",
        "nav": 1.4414
      },
      {
        "date": "2026-12-03",
        "nav": 1.4526
      },
      {
        "date": "2026-12-04",
        "nav": 1.3964
      },
      {
        "date": "2026-12-07",
        "nav": 1.3785
      },
      {
        "date": "2026-12-08",
        "nav": 1.4132
      },
      {
        "date": "2026-12-09",
        "nav": 1.3973
      },
      {
        "date": "2026-12-10",
        "nav": 1.4124
      },
      {
        "date": "2026-12-11",
        "nav": 1.4047
      },
      {
        "date": "2026-12-14",
        "nav": 1.4148
      },
      {
        "date": "2026-12-15",
        "nav": 1.4203
      }
    ],
    "501201": [
      {
        "date": "2026-11-18",
        "nav": 1.2851
      },
      {
        "date": "2026-11-19",
        "nav": 1.2817
      },
      {
        "date": "2026-11-20",
        "nav": 1.2146
      },
      {
        "date": "2026-11-23",
        "nav": 1.2555
      },
      {
        "date": "2026-11-24",
        "nav": 1.2636
      },
      {
        "date": "2026-11-25",
        "nav": 1.2
      },
      {
        "date": "2026-11-26",
        "nav": 1.2114
      },
      {
        "date": "2026-11-27",
        "nav": 1.397
      },
      {
        "date": "2026-11-30",
        "nav": 1.5249
      },
      {
        "date": "2026-12-01",
        "nav": 1.4964
      },
      {
        "date": "2026-12-02",
        "nav": 1.5505
      },
      {
        "date": "2026-12-03",
        "nav": 1.5431
      },
      {
        "date": "2026-12-04",
        "nav": 1.4569
      },
      {
        "date": "2026-12-07",
        "nav": 1.393
      },
      {
        "date": "2026-12-08",
        "nav": 1.4266
      },
      {
        "date": "2026-12-09",
        "nav": 1.4186
      },
      {
        "date": "2026-12-10",
        "nav": 1.4325
      },
      {
        "date": "2026-12-11",
        "nav": 1.3941
      },
      {
        "date": "2026-12-14",
        "nav": 1.391
      },
      {
        "date": "2026-12-15",
        "nav": 1.4249
      }
    ],
    "450009": [
      {
        "date": "2026-11-18",
        "nav": 2.5554
      },
      {
        "date": "2026-11-19",
        "nav": 2.546
      },
      {
        "date": "2026-11-20",
        "nav": 2.5019
      },
      {
        "date": "2026-11-23",
        "nav": 2.5245
      },
      {
        "date": "2026-11-24",
        "nav": 2.5148
      },
      {
        "date": "2026-11-25",
        "nav": 2.491
      },
      {
        "date": "2026-11-26",
        "nav": 2.4948
      },
      {
        "date": "2026-11-27",
        "nav": 2.5582
      },
      {
        "date": "2026-11-30",
        "nav": 2.5886
      },
      {
        "date": "2026-12-01",
        "nav": 2.5908
      },
      {
        "date": "2026-12-02",
        "nav": 2.5898
      },
      {
        "date": "2026-12-03",
        "nav": 2.5833
      },
      {
        "date": "2026-12-04",
        "nav": 2.5604
      },
      {
        "date": "2026-12-07",
        "nav": 2.5907
      },
      {
        "date": "2026-12-08",
        "nav": 2.6232
      },
      {
        "date": "2026-12-09",
        "nav": 2.6117
      },
      {
        "date": "2026-12-10",
        "nav": 2.6432
      },
      {
        "date": "2026-12-11",
        "nav": 2.6385
      },
      {
        "date": "2026-12-14",
        "nav": 2.6487
      },
      {
        "date": "2026-12-15",
        "nav": 2.6468
      }
    ],
    "399011": [
      {
        "date": "2026-11-18",
        "nav": 0.874
      },
      {
        "date": "2026-11-19",
        "nav": 0.868
      },
      {
        "date": "2026-11-20",
        "nav": 0.84
      },
      {
        "date": "2026-11-23",
        "nav": 0.874
      },
      {
        "date": "2026-11-24",
        "nav": 0.866
      },
      {
        "date": "2026-11-25",
        "nav": 0.852
      },
      {
        "date": "2026-11-26",
        "nav": 0.854
      },
      {
        "date": "2026-11-27",
        "nav": 0.909
      },
      {
        "date": "2026-11-30",
        "nav": 0.929
      },
      {
        "date": "2026-12-01",
        "nav": 0.908
      },
      {
        "date": "2026-12-02",
        "nav": 0.908
      },
      {
        "date": "2026-12-03",
        "nav": 0.916
      },
      {
        "date": "2026-12-04",
        "nav": 0.905
      },
      {
        "date": "2026-12-07",
        "nav": 0.901
      },
      {
        "date": "2026-12-08",
        "nav": 0.92
      },
      {
        "date": "2026-12-09",
        "nav": 0.907
      },
      {
        "date": "2026-12-10",
        "nav": 0.915
      },
      {
        "date": "2026-12-11",
        "nav": 0.904
      },
      {
        "date": "2026-12-14",
        "nav": 0.9
      },
      {
        "date": "2026-12-15",
        "nav": 0.891
      }
    ],
    "376510": [
      {
        "date": "2026-11-18",
        "nav": 2.4363
      },
      {
        "date": "2026-11-19",
        "nav": 2.4413
      },
      {
        "date": "2026-11-20",
        "nav": 2.4353
      },
      {
        "date": "2026-11-23",
        "nav": 2.4205
      },
      {
        "date": "2026-11-24",
        "nav": 2.4183
      },
      {
        "date": "2026-11-25",
        "nav": 2.4207
      },
      {
        "date": "2026-11-26",
        "nav": 2.4206
      },
      {
        "date": "2026-11-27",
        "nav": 2.4138
      },
      {
        "date": "2026-11-30",
        "nav": 2.4086
      },
      {
        "date": "2026-12-01",
        "nav": 2.4212
      },
      {
        "date": "2026-12-02",
        "nav": 2.4189
      },
      {
        "date": "2026-12-03",
        "nav": 2.4224
      },
      {
        "date": "2026-12-04",
        "nav": 2.4466
      },
      {
        "date": "2026-12-07",
        "nav": 2.4996
      },
      {
        "date": "2026-12-08",
        "nav": 2.4959
      },
      {
        "date": "2026-12-09",
        "nav": 2.4831
      },
      {
        "date": "2026-12-10",
        "nav": 2.5088
      },
      {
        "date": "2026-12-11",
        "nav": 2.5193
      },
      {
        "date": "2026-12-14",
        "nav": 2.5325
      },
      {
        "date": "2026-12-15",
        "nav": 2.528
      }
    ],
    "360001": [
      {
        "date": "2026-11-18",
        "nav": 1.1568
      },
      {
        "date": "2026-11-19",
        "nav": 1.145
      },
      {
        "date": "2026-11-20",
        "nav": 1.1101
      },
      {
        "date": "2026-11-23",
        "nav": 1.129
      },
      {
        "date": "2026-11-24",
        "nav": 1.1284
      },
      {
        "date": "2026-11-25",
        "nav": 1.0951
      },
      {
        "date": "2026-11-26",
        "nav": 1.0974
      },
      {
        "date": "2026-11-27",
        "nav": 1.1628
      },
      {
        "date": "2026-11-30",
        "nav": 1.2001
      },
      {
        "date": "2026-12-01",
        "nav": 1.1901
      },
      {
        "date": "2026-12-02",
        "nav": 1.2024
      },
      {
        "date": "2026-12-03",
        "nav": 1.2091
      },
      {
        "date": "2026-12-04",
        "nav": 1.1762
      },
      {
        "date": "2026-12-07",
        "nav": 1.1603
      },
      {
        "date": "2026-12-08",
        "nav": 1.1872
      },
      {
        "date": "2026-12-09",
        "nav": 1.1776
      },
      {
        "date": "2026-12-10",
        "nav": 1.1904
      },
      {
        "date": "2026-12-11",
        "nav": 1.1837
      },
      {
        "date": "2026-12-14",
        "nav": 1.1856
      },
      {
        "date": "2026-12-15",
        "nav": 1.1877
      }
    ],
    "970185": [
      {
        "date": "2026-11-18",
        "nav": 0.9197
      },
      {
        "date": "2026-11-19",
        "nav": 0.9222
      },
      {
        "date": "2026-11-20",
        "nav": 0.8932
      },
      {
        "date": "2026-11-23",
        "nav": 0.9076
      },
      {
        "date": "2026-11-24",
        "nav": 0.9107
      },
      {
        "date": "2026-11-25",
        "nav": 0.8754
      },
      {
        "date": "2026-11-26",
        "nav": 0.8757
      },
      {
        "date": "2026-11-27",
        "nav": 0.9516
      },
      {
        "date": "2026-11-30",
        "nav": 0.9981
      },
      {
        "date": "2026-12-01",
        "nav": 0.9889
      },
      {
        "date": "2026-12-02",
        "nav": 1.004
      },
      {
        "date": "2026-12-03",
        "nav": 0.9994
      },
      {
        "date": "2026-12-04",
        "nav": 0.9703
      },
      {
        "date": "2026-12-07",
        "nav": 0.9561
      },
      {
        "date": "2026-12-08",
        "nav": 0.9754
      },
      {
        "date": "2026-12-09",
        "nav": 0.9737
      },
      {
        "date": "2026-12-10",
        "nav": 0.9786
      },
      {
        "date": "2026-12-11",
        "nav": 0.967
      },
      {
        "date": "2026-12-14",
        "nav": 0.9668
      },
      {
        "date": "2026-12-15",
        "nav": 0.9783
      }
    ],
    "970184": [
      {
        "date": "2026-11-18",
        "nav": 0.9791
      },
      {
        "date": "2026-11-19",
        "nav": 0.9818
      },
      {
        "date": "2026-11-20",
        "nav": 0.951
      },
      {
        "date": "2026-11-23",
        "nav": 0.9663
      },
      {
        "date": "2026-11-24",
        "nav": 0.9697
      },
      {
        "date": "2026-11-25",
        "nav": 0.932
      },
      {
        "date": "2026-11-26",
        "nav": 0.9324
      },
      {
        "date": "2026-11-27",
        "nav": 1.0132
      },
      {
        "date": "2026-11-30",
        "nav": 1.0628
      },
      {
        "date": "2026-12-01",
        "nav": 1.0529
      },
      {
        "date": "2026-12-02",
        "nav": 1.0691
      },
      {
        "date": "2026-12-03",
        "nav": 1.0642
      },
      {
        "date": "2026-12-04",
        "nav": 1.0332
      },
      {
        "date": "2026-12-07",
        "nav": 1.0181
      },
      {
        "date": "2026-12-08",
        "nav": 1.0387
      },
      {
        "date": "2026-12-09",
        "nav": 1.0369
      },
      {
        "date": "2026-12-10",
        "nav": 1.0421
      },
      {
        "date": "2026-12-11",
        "nav": 1.0298
      },
      {
        "date": "2026-12-14",
        "nav": 1.0296
      },
      {
        "date": "2026-12-15",
        "nav": 1.0419
      }
    ],
    "970121": [
      {
        "date": "2026-11-18",
        "nav": 1.0345
      },
      {
        "date": "2026-11-19",
        "nav": 1.0307
      },
      {
        "date": "2026-11-20",
        "nav": 1.0295
      },
      {
        "date": "2026-11-23",
        "nav": 1.0305
      },
      {
        "date": "2026-11-24",
        "nav": 1.0295
      },
      {
        "date": "2026-11-25",
        "nav": 1.0234
      },
      {
        "date": "2026-11-26",
        "nav": 1.0205
      },
      {
        "date": "2026-11-27",
        "nav": 1.0271
      },
      {
        "date": "2026-11-30",
        "nav": 1.0291
      },
      {
        "date": "2026-12-01",
        "nav": 1.0281
      },
      {
        "date": "2026-12-02",
        "nav": 1.0263
      },
      {
        "date": "2026-12-03",
        "nav": 1.0253
      },
      {
        "date": "2026-12-04",
        "nav": 1.0247
      },
      {
        "date": "2026-12-07",
        "nav": 1.0272
      },
      {
        "date": "2026-12-08",
        "nav": 1.027
      },
      {
        "date": "2026-12-09",
        "nav": 1.0262
      },
      {
        "date": "2026-12-10",
        "nav": 1.0281
      },
      {
        "date": "2026-12-11",
        "nav": 1.0299
      },
      {
        "date": "2026-12-14",
        "nav": 1.0297
      },
      {
        "date": "2026-12-15",
        "nav": 1.0289
      }
    ],
    "970119": [
      {
        "date": "2026-11-18",
        "nav": 1.0102
      },
      {
        "date": "2026-11-19",
        "nav": 1.0065
      },
      {
        "date": "2026-11-20",
        "nav": 1.0054
      },
      {
        "date": "2026-11-23",
        "nav": 1.0063
      },
      {
        "date": "2026-11-24",
        "nav": 1.0054
      },
      {
        "date": "2026-11-25",
        "nav": 0.9995
      },
      {
        "date": "2026-11-26",
        "nav": 0.9966
      },
      {
        "date": "2026-11-27",
        "nav": 1.0031
      },
      {
        "date": "2026-11-30",
        "nav": 1.0051
      },
      {
        "date": "2026-12-01",
        "nav": 1.0042
      },
      {
        "date": "2026-12-02",
        "nav": 1.0024
      },
      {
        "date": "2026-12-03",
        "nav": 1.0015
      },
      {
        "date": "2026-12-04",
        "nav": 1.0009
      },
      {
        "date": "2026-12-07",
        "nav": 1.0034
      },
      {
        "date": "2026-12-08",
        "nav": 1.0032
      },
      {
        "date": "2026-12-09",
        "nav": 1.0024
      },
      {
        "date": "2026-12-10",
        "nav": 1.0043
      },
      {
        "date": "2026-12-11",
        "nav": 1.006
      },
      {
        "date": "2026-12-14",
        "nav": 1.006
      },
      {
        "date": "2026-12-15",
        "nav": 1.0051
      }
    ],
    "970069": [
      {
        "date": "2026-11-18",
        "nav": 0.7088
      },
      {
        "date": "2026-11-19",
        "nav": 0.7054
      },
      {
        "date": "2026-11-20",
        "nav": 0.6957
      },
      {
        "date": "2026-11-23",
        "nav": 0.6973
      },
      {
        "date": "2026-11-24",
        "nav": 0.6971
      },
      {
        "date": "2026-11-25",
        "nav": 0.6917
      },
      {
        "date": "2026-11-26",
        "nav": 0.686
      },
      {
        "date": "2026-11-27",
        "nav": 0.6884
      },
      {
        "date": "2026-11-30",
        "nav": 0.6903
      },
      {
        "date": "2026-12-01",
        "nav": 0.69
      },
      {
        "date": "2026-12-02",
        "nav": 0.6901
      },
      {
        "date": "2026-12-03",
        "nav": 0.692
      },
      {
        "date": "2026-12-04",
        "nav": 0.6983
      },
      {
        "date": "2026-12-07",
        "nav": 0.7123
      },
      {
        "date": "2026-12-08",
        "nav": 0.7106
      },
      {
        "date": "2026-12-09",
        "nav": 0.7053
      },
      {
        "date": "2026-12-10",
        "nav": 0.7117
      },
      {
        "date": "2026-12-11",
        "nav": 0.7159
      },
      {
        "date": "2026-12-14",
        "nav": 0.7212
      },
      {
        "date": "2026-12-15",
        "nav": 0.7218
      }
    ],
    "970067": [
      {
        "date": "2026-11-18",
        "nav": 0.7275
      },
      {
        "date": "2026-11-19",
        "nav": 0.724
      },
      {
        "date": "2026-11-20",
        "nav": 0.7141
      },
      {
        "date": "2026-11-23",
        "nav": 0.7157
      },
      {
        "date": "2026-11-24",
        "nav": 0.7156
      },
      {
        "date": "2026-11-25",
        "nav": 0.7101
      },
      {
        "date": "2026-11-26",
        "nav": 0.7042
      },
      {
        "date": "2026-11-27",
        "nav": 0.7067
      },
      {
        "date": "2026-11-30",
        "nav": 0.7087
      },
      {
        "date": "2026-12-01",
        "nav": 0.7083
      },
      {
        "date": "2026-12-02",
        "nav": 0.7084
      },
      {
        "date": "2026-12-03",
        "nav": 0.7104
      },
      {
        "date": "2026-12-04",
        "nav": 0.7169
      },
      {
        "date": "2026-12-07",
        "nav": 0.7313
      },
      {
        "date": "2026-12-08",
        "nav": 0.7295
      },
      {
        "date": "2026-12-09",
        "nav": 0.7241
      },
      {
        "date": "2026-12-10",
        "nav": 0.7307
      },
      {
        "date": "2026-12-11",
        "nav": 0.735
      },
      {
        "date": "2026-12-14",
        "nav": 0.7405
      },
      {
        "date": "2026-12-15",
        "nav": 0.7412
      }
    ],
    "959991": [
      {
        "date": "2026-11-18",
        "nav": 1.8833
      },
      {
        "date": "2026-11-19",
        "nav": 1.8891
      },
      {
        "date": "2026-11-20",
        "nav": 1.8622
      },
      {
        "date": "2026-11-23",
        "nav": 1.8967
      },
      {
        "date": "2026-11-24",
        "nav": 1.9077
      },
      {
        "date": "2026-11-25",
        "nav": 1.8682
      },
      {
        "date": "2026-11-26",
        "nav": 1.8927
      },
      {
        "date": "2026-11-27",
        "nav": 2.0401
      },
      {
        "date": "2026-11-30",
        "nav": 2.1207
      },
      {
        "date": "2026-12-01",
        "nav": 2.07
      },
      {
        "date": "2026-12-02",
        "nav": 2.0959
      },
      {
        "date": "2026-12-03",
        "nav": 2.0694
      },
      {
        "date": "2026-12-04",
        "nav": 1.9928
      },
      {
        "date": "2026-12-07",
        "nav": 1.9378
      },
      {
        "date": "2026-12-08",
        "nav": 1.9669
      },
      {
        "date": "2026-12-09",
        "nav": 1.9472
      },
      {
        "date": "2026-12-10",
        "nav": 1.9648
      },
      {
        "date": "2026-12-11",
        "nav": 1.9424
      },
      {
        "date": "2026-12-14",
        "nav": 1.9417
      },
      {
        "date": "2026-12-15",
        "nav": 1.9574
      }
    ],
    "952099": [
      {
        "date": "2026-11-18",
        "nav": 2.2176
      },
      {
        "date": "2026-11-19",
        "nav": 2.2031
      },
      {
        "date": "2026-11-20",
        "nav": 2.1324
      },
      {
        "date": "2026-11-23",
        "nav": 2.1863
      },
      {
        "date": "2026-11-24",
        "nav": 2.1916
      },
      {
        "date": "2026-11-25",
        "nav": 2.1354
      },
      {
        "date": "2026-11-26",
        "nav": 2.116
      },
      {
        "date": "2026-11-27",
        "nav": 2.2449
      },
      {
        "date": "2026-11-30",
        "nav": 2.3037
      },
      {
        "date": "2026-12-01",
        "nav": 2.2674
      },
      {
        "date": "2026-12-02",
        "nav": 2.2677
      },
      {
        "date": "2026-12-03",
        "nav": 2.2619
      },
      {
        "date": "2026-12-04",
        "nav": 2.2257
      },
      {
        "date": "2026-12-07",
        "nav": 2.2201
      },
      {
        "date": "2026-12-08",
        "nav": 2.2644
      },
      {
        "date": "2026-12-09",
        "nav": 2.2404
      },
      {
        "date": "2026-12-10",
        "nav": 2.2562
      },
      {
        "date": "2026-12-11",
        "nav": 2.2466
      },
      {
        "date": "2026-12-14",
        "nav": 2.2602
      },
      {
        "date": "2026-12-15",
        "nav": 2.2595
      }
    ],
    "952035": [
      {
        "date": "2026-11-18",
        "nav": 0.6817
      },
      {
        "date": "2026-11-19",
        "nav": 0.6722
      },
      {
        "date": "2026-11-20",
        "nav": 0.6486
      },
      {
        "date": "2026-11-23",
        "nav": 0.6729
      },
      {
        "date": "2026-11-24",
        "nav": 0.675
      },
      {
        "date": "2026-11-25",
        "nav": 0.6474
      },
      {
        "date": "2026-11-26",
        "nav": 0.6362
      },
      {
        "date": "2026-11-27",
        "nav": 0.6844
      },
      {
        "date": "2026-11-30",
        "nav": 0.7058
      },
      {
        "date": "2026-12-01",
        "nav": 0.6901
      },
      {
        "date": "2026-12-02",
        "nav": 0.6908
      },
      {
        "date": "2026-12-03",
        "nav": 0.6882
      },
      {
        "date": "2026-12-04",
        "nav": 0.6763
      },
      {
        "date": "2026-12-07",
        "nav": 0.6726
      },
      {
        "date": "2026-12-08",
        "nav": 0.6894
      },
      {
        "date": "2026-12-09",
        "nav": 0.676
      },
      {
        "date": "2026-12-10",
        "nav": 0.6858
      },
      {
        "date": "2026-12-11",
        "nav": 0.6837
      },
      {
        "date": "2026-12-14",
        "nav": 0.687
      },
      {
        "date": "2026-12-15",
        "nav": 0.6893
      }
    ],
    "952004": [
      {
        "date": "2026-11-18",
        "nav": 3.756
      },
      {
        "date": "2026-11-19",
        "nav": 3.7146
      },
      {
        "date": "2026-11-20",
        "nav": 3.5907
      },
      {
        "date": "2026-11-23",
        "nav": 3.7293
      },
      {
        "date": "2026-11-24",
        "nav": 3.755
      },
      {
        "date": "2026-11-25",
        "nav": 3.6394
      },
      {
        "date": "2026-11-26",
        "nav": 3.5989
      },
      {
        "date": "2026-11-27",
        "nav": 3.8547
      },
      {
        "date": "2026-11-30",
        "nav": 3.9496
      },
      {
        "date": "2026-12-01",
        "nav": 3.868
      },
      {
        "date": "2026-12-02",
        "nav": 3.8738
      },
      {
        "date": "2026-12-03",
        "nav": 3.8594
      },
      {
        "date": "2026-12-04",
        "nav": 3.7756
      },
      {
        "date": "2026-12-07",
        "nav": 3.7414
      },
      {
        "date": "2026-12-08",
        "nav": 3.8343
      },
      {
        "date": "2026-12-09",
        "nav": 3.7876
      },
      {
        "date": "2026-12-10",
        "nav": 3.7934
      },
      {
        "date": "2026-12-11",
        "nav": 3.7689
      },
      {
        "date": "2026-12-14",
        "nav": 3.7724
      },
      {
        "date": "2026-12-15",
        "nav": 3.8013
      }
    ],
    "881007": [
      {
        "date": "2026-11-18",
        "nav": 0.4526
      },
      {
        "date": "2026-11-19",
        "nav": 0.4524
      },
      {
        "date": "2026-11-20",
        "nav": 0.45
      },
      {
        "date": "2026-11-23",
        "nav": 0.4476
      },
      {
        "date": "2026-11-24",
        "nav": 0.4513
      },
      {
        "date": "2026-11-25",
        "nav": 0.4414
      },
      {
        "date": "2026-11-26",
        "nav": 0.4401
      },
      {
        "date": "2026-11-27",
        "nav": 0.4557
      },
      {
        "date": "2026-11-30",
        "nav": 0.462
      },
      {
        "date": "2026-12-01",
        "nav": 0.4552
      },
      {
        "date": "2026-12-02",
        "nav": 0.4565
      },
      {
        "date": "2026-12-03",
        "nav": 0.4555
      },
      {
        "date": "2026-12-04",
        "nav": 0.4494
      },
      {
        "date": "2026-12-07",
        "nav": 0.4481
      },
      {
        "date": "2026-12-08",
        "nav": 0.451
      },
      {
        "date": "2026-12-09",
        "nav": 0.4513
      },
      {
        "date": "2026-12-10",
        "nav": 0.4526
      },
      {
        "date": "2026-12-11",
        "nav": 0.4455
      },
      {
        "date": "2026-12-14",
        "nav": 0.4418
      },
      {
        "date": "2026-12-15",
        "nav": 0.4456
      }
    ],
    "880007": [
      {
        "date": "2026-11-18",
        "nav": 0.4616
      },
      {
        "date": "2026-11-19",
        "nav": 0.4615
      },
      {
        "date": "2026-11-20",
        "nav": 0.459
      },
      {
        "date": "2026-11-23",
        "nav": 0.4566
      },
      {
        "date": "2026-11-24",
        "nav": 0.4603
      },
      {
        "date": "2026-11-25",
        "nav": 0.4502
      },
      {
        "date": "2026-11-26",
        "nav": 0.4489
      },
      {
        "date": "2026-11-27",
        "nav": 0.4648
      },
      {
        "date": "2026-11-30",
        "nav": 0.4713
      },
      {
        "date": "2026-12-01",
        "nav": 0.4644
      },
      {
        "date": "2026-12-02",
        "nav": 0.4657
      },
      {
        "date": "2026-12-03",
        "nav": 0.4647
      },
      {
        "date": "2026-12-04",
        "nav": 0.4585
      },
      {
        "date": "2026-12-07",
        "nav": 0.4571
      },
      {
        "date": "2026-12-08",
        "nav": 0.4602
      },
      {
        "date": "2026-12-09",
        "nav": 0.4605
      },
      {
        "date": "2026-12-10",
        "nav": 0.4618
      },
      {
        "date": "2026-12-11",
        "nav": 0.4545
      },
      {
        "date": "2026-12-14",
        "nav": 0.4507
      },
      {
        "date": "2026-12-15",
        "nav": 0.4546
      }
    ],
    "770001": [
      {
        "date": "2026-11-18",
        "nav": 1.2647
      },
      {
        "date": "2026-11-19",
        "nav": 1.2644
      },
      {
        "date": "2026-11-20",
        "nav": 1.263
      },
      {
        "date": "2026-11-23",
        "nav": 1.2579
      },
      {
        "date": "2026-11-24",
        "nav": 1.2557
      },
      {
        "date": "2026-11-25",
        "nav": 1.2476
      },
      {
        "date": "2026-11-26",
        "nav": 1.2518
      },
      {
        "date": "2026-11-27",
        "nav": 1.2616
      },
      {
        "date": "2026-11-30",
        "nav": 1.2685
      },
      {
        "date": "2026-12-01",
        "nav": 1.264
      },
      {
        "date": "2026-12-02",
        "nav": 1.2624
      },
      {
        "date": "2026-12-03",
        "nav": 1.26
      },
      {
        "date": "2026-12-04",
        "nav": 1.2532
      },
      {
        "date": "2026-12-07",
        "nav": 1.2562
      },
      {
        "date": "2026-12-08",
        "nav": 1.2603
      },
      {
        "date": "2026-12-09",
        "nav": 1.2596
      },
      {
        "date": "2026-12-10",
        "nav": 1.26
      },
      {
        "date": "2026-12-11",
        "nav": 1.2569
      },
      {
        "date": "2026-12-14",
        "nav": 1.2596
      },
      {
        "date": "2026-12-15",
        "nav": 1.2626
      }
    ],
    "762001": [
      {
        "date": "2026-11-18",
        "nav": 1.0634
      },
      {
        "date": "2026-11-19",
        "nav": 1.0599
      },
      {
        "date": "2026-11-20",
        "nav": 1.051
      },
      {
        "date": "2026-11-23",
        "nav": 1.0531
      },
      {
        "date": "2026-11-24",
        "nav": 1.0498
      },
      {
        "date": "2026-11-25",
        "nav": 1.0512
      },
      {
        "date": "2026-11-26",
        "nav": 1.0452
      },
      {
        "date": "2026-11-27",
        "nav": 1.0507
      },
      {
        "date": "2026-11-30",
        "nav": 1.0529
      },
      {
        "date": "2026-12-01",
        "nav": 1.0471
      },
      {
        "date": "2026-12-02",
        "nav": 1.0467
      },
      {
        "date": "2026-12-03",
        "nav": 1.0489
      },
      {
        "date": "2026-12-04",
        "nav": 1.0502
      },
      {
        "date": "2026-12-07",
        "nav": 1.0642
      },
      {
        "date": "2026-12-08",
        "nav": 1.0704
      },
      {
        "date": "2026-12-09",
        "nav": 1.0702
      },
      {
        "date": "2026-12-10",
        "nav": 1.078
      },
      {
        "date": "2026-12-11",
        "nav": 1.0834
      },
      {
        "date": "2026-12-14",
        "nav": 1.0876
      },
      {
        "date": "2026-12-15",
        "nav": 1.0871
      }
    ],
    "750005": [
      {
        "date": "2026-11-18",
        "nav": 1.1745
      },
      {
        "date": "2026-11-19",
        "nav": 1.1706
      },
      {
        "date": "2026-11-20",
        "nav": 1.1627
      },
      {
        "date": "2026-11-23",
        "nav": 1.1635
      },
      {
        "date": "2026-11-24",
        "nav": 1.1618
      },
      {
        "date": "2026-11-25",
        "nav": 1.1598
      },
      {
        "date": "2026-11-26",
        "nav": 1.1628
      },
      {
        "date": "2026-11-27",
        "nav": 1.1744
      },
      {
        "date": "2026-11-30",
        "nav": 1.1812
      },
      {
        "date": "2026-12-01",
        "nav": 1.1723
      },
      {
        "date": "2026-12-02",
        "nav": 1.1671
      },
      {
        "date": "2026-12-03",
        "nav": 1.1638
      },
      {
        "date": "2026-12-04",
        "nav": 1.1539
      },
      {
        "date": "2026-12-07",
        "nav": 1.1593
      },
      {
        "date": "2026-12-08",
        "nav": 1.1669
      },
      {
        "date": "2026-12-09",
        "nav": 1.1529
      },
      {
        "date": "2026-12-10",
        "nav": 1.16
      },
      {
        "date": "2026-12-11",
        "nav": 1.1638
      },
      {
        "date": "2026-12-14",
        "nav": 1.1714
      },
      {
        "date": "2026-12-15",
        "nav": 1.1686
      }
    ],
    "750001": [
      {
        "date": "2026-11-18",
        "nav": 2.6187
      },
      {
        "date": "2026-11-19",
        "nav": 2.6355
      },
      {
        "date": "2026-11-20",
        "nav": 2.6049
      },
      {
        "date": "2026-11-23",
        "nav": 2.6417
      },
      {
        "date": "2026-11-24",
        "nav": 2.6419
      },
      {
        "date": "2026-11-25",
        "nav": 2.6131
      },
      {
        "date": "2026-11-26",
        "nav": 2.6362
      },
      {
        "date": "2026-11-27",
        "nav": 2.7684
      },
      {
        "date": "2026-11-30",
        "nav": 2.83
      },
      {
        "date": "2026-12-01",
        "nav": 2.7982
      },
      {
        "date": "2026-12-02",
        "nav": 2.8094
      },
      {
        "date": "2026-12-03",
        "nav": 2.7903
      },
      {
        "date": "2026-12-04",
        "nav": 2.7172
      },
      {
        "date": "2026-12-07",
        "nav": 2.6828
      },
      {
        "date": "2026-12-08",
        "nav": 2.7015
      },
      {
        "date": "2026-12-09",
        "nav": 2.6781
      },
      {
        "date": "2026-12-10",
        "nav": 2.6965
      },
      {
        "date": "2026-12-11",
        "nav": 2.6799
      },
      {
        "date": "2026-12-14",
        "nav": 2.6938
      },
      {
        "date": "2026-12-15",
        "nav": 2.7064
      }
    ],
    "740001": [
      {
        "date": "2026-11-18",
        "nav": 2.056
      },
      {
        "date": "2026-11-19",
        "nav": 2.063
      },
      {
        "date": "2026-11-20",
        "nav": 1.992
      },
      {
        "date": "2026-11-23",
        "nav": 2.032
      },
      {
        "date": "2026-11-24",
        "nav": 2.056
      },
      {
        "date": "2026-11-25",
        "nav": 1.986
      },
      {
        "date": "2026-11-26",
        "nav": 2.004
      },
      {
        "date": "2026-11-27",
        "nav": 2.235
      },
      {
        "date": "2026-11-30",
        "nav": 2.361
      },
      {
        "date": "2026-12-01",
        "nav": 2.297
      },
      {
        "date": "2026-12-02",
        "nav": 2.337
      },
      {
        "date": "2026-12-03",
        "nav": 2.31
      },
      {
        "date": "2026-12-04",
        "nav": 2.224
      },
      {
        "date": "2026-12-07",
        "nav": 2.158
      },
      {
        "date": "2026-12-08",
        "nav": 2.192
      },
      {
        "date": "2026-12-09",
        "nav": 2.182
      },
      {
        "date": "2026-12-10",
        "nav": 2.205
      },
      {
        "date": "2026-12-11",
        "nav": 2.165
      },
      {
        "date": "2026-12-14",
        "nav": 2.161
      },
      {
        "date": "2026-12-15",
        "nav": 2.176
      }
    ],
    "730002": [
      {
        "date": "2026-11-18",
        "nav": 1.6079
      },
      {
        "date": "2026-11-19",
        "nav": 1.6002
      },
      {
        "date": "2026-11-20",
        "nav": 1.6031
      },
      {
        "date": "2026-11-23",
        "nav": 1.592
      },
      {
        "date": "2026-11-24",
        "nav": 1.5871
      },
      {
        "date": "2026-11-25",
        "nav": 1.5854
      },
      {
        "date": "2026-11-26",
        "nav": 1.5923
      },
      {
        "date": "2026-11-27",
        "nav": 1.5848
      },
      {
        "date": "2026-11-30",
        "nav": 1.5764
      },
      {
        "date": "2026-12-01",
        "nav": 1.5868
      },
      {
        "date": "2026-12-02",
        "nav": 1.5791
      },
      {
        "date": "2026-12-03",
        "nav": 1.5783
      },
      {
        "date": "2026-12-04",
        "nav": 1.5841
      },
      {
        "date": "2026-12-07",
        "nav": 1.5942
      },
      {
        "date": "2026-12-08",
        "nav": 1.5915
      },
      {
        "date": "2026-12-09",
        "nav": 1.587
      },
      {
        "date": "2026-12-10",
        "nav": 1.5905
      },
      {
        "date": "2026-12-11",
        "nav": 1.5942
      },
      {
        "date": "2026-12-14",
        "nav": 1.6026
      },
      {
        "date": "2026-12-15",
        "nav": 1.6081
      }
    ],
    "730001": [
      {
        "date": "2026-11-18",
        "nav": 0.4797
      },
      {
        "date": "2026-11-19",
        "nav": 0.4692
      },
      {
        "date": "2026-11-20",
        "nav": 0.4382
      },
      {
        "date": "2026-11-23",
        "nav": 0.4577
      },
      {
        "date": "2026-11-24",
        "nav": 0.4642
      },
      {
        "date": "2026-11-25",
        "nav": 0.4414
      },
      {
        "date": "2026-11-26",
        "nav": 0.4492
      },
      {
        "date": "2026-11-27",
        "nav": 0.4971
      },
      {
        "date": "2026-11-30",
        "nav": 0.5324
      },
      {
        "date": "2026-12-01",
        "nav": 0.5126
      },
      {
        "date": "2026-12-02",
        "nav": 0.5316
      },
      {
        "date": "2026-12-03",
        "nav": 0.5248
      },
      {
        "date": "2026-12-04",
        "nav": 0.4998
      },
      {
        "date": "2026-12-07",
        "nav": 0.4781
      },
      {
        "date": "2026-12-08",
        "nav": 0.5038
      },
      {
        "date": "2026-12-09",
        "nav": 0.5031
      },
      {
        "date": "2026-12-10",
        "nav": 0.5046
      },
      {
        "date": "2026-12-11",
        "nav": 0.5002
      },
      {
        "date": "2026-12-14",
        "nav": 0.5018
      },
      {
        "date": "2026-12-15",
        "nav": 0.5043
      }
    ],
    "720001": [
      {
        "date": "2026-11-18",
        "nav": 8.152
      },
      {
        "date": "2026-11-19",
        "nav": 8.199
      },
      {
        "date": "2026-11-20",
        "nav": 7.912
      },
      {
        "date": "2026-11-23",
        "nav": 8.208
      },
      {
        "date": "2026-11-24",
        "nav": 8.251
      },
      {
        "date": "2026-11-25",
        "nav": 8.063
      },
      {
        "date": "2026-11-26",
        "nav": 8.236
      },
      {
        "date": "2026-11-27",
        "nav": 9.196
      },
      {
        "date": "2026-11-30",
        "nav": 9.617
      },
      {
        "date": "2026-12-01",
        "nav": 9.42
      },
      {
        "date": "2026-12-02",
        "nav": 9.605
      },
      {
        "date": "2026-12-03",
        "nav": 9.574
      },
      {
        "date": "2026-12-04",
        "nav": 9.024
      },
      {
        "date": "2026-12-07",
        "nav": 8.619
      },
      {
        "date": "2026-12-08",
        "nav": 8.728
      },
      {
        "date": "2026-12-09",
        "nav": 8.578
      },
      {
        "date": "2026-12-10",
        "nav": 8.712
      },
      {
        "date": "2026-12-11",
        "nav": 8.559
      },
      {
        "date": "2026-12-14",
        "nav": 8.528
      },
      {
        "date": "2026-12-15",
        "nav": 8.644
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": -0.13,
      "nav": 4.0143,
      "price": 4.0143,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.05,
      "nav": 2.6837,
      "price": 2.6837,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": -0.04,
      "nav": 3.3973,
      "price": 3.3973,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": -0.09,
      "nav": 0.8175,
      "price": 0.8175,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": -0.12,
      "nav": 1.8182,
      "price": 1.8182,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": -0.15,
      "nav": 2.5276,
      "price": 2.5276,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 5.2932,
      "price": 5.2932,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": -0.1,
      "nav": 1.66,
      "price": 1.66,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 1.1143,
      "price": 1.1143,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 2.485,
      "price": 2.485,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.05,
      "nav": 1.233,
      "price": 1.233,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": -0.04,
      "nav": 2.117,
      "price": 2.117,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": -0.05,
      "nav": 1.3619,
      "price": 1.3619,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.04,
      "nav": 1.9492,
      "price": 1.9492,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": -0.03,
      "nav": 1.4203,
      "price": 1.4203,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 1.4249,
      "price": 1.4249,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.05,
      "nav": 2.6468,
      "price": 2.6468,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": 0.16,
      "nav": 0.891,
      "price": 0.891,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.06,
      "nav": 2.528,
      "price": 2.528,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": -0.0,
      "nav": 1.1877,
      "price": 1.1877,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 3.96,
      "sharpe": -2.52,
      "calmar": -2.52
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 1.62,
      "sharpe": -7.59,
      "calmar": -7.59
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 1.32,
      "sharpe": -7.88,
      "calmar": -7.88
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 2.82,
      "sharpe": 3.01,
      "calmar": 3.01
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 3.69,
      "sharpe": -3.48,
      "calmar": -3.48
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 4.43,
      "sharpe": -2.01,
      "calmar": -2.01
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 2.16,
      "sharpe": -0.32,
      "calmar": -0.32
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 3.04,
      "sharpe": -3.03,
      "calmar": -3.03
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 0.21,
      "sharpe": -4.26,
      "calmar": -4.26
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 0.42,
      "sharpe": -5.86,
      "calmar": -5.86
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 1.35,
      "sharpe": 2.86,
      "calmar": 2.86
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 1.14,
      "sharpe": -0.88,
      "calmar": -0.88
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 1.6,
      "sharpe": -8.53,
      "calmar": -8.53
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 1.24,
      "sharpe": 1.0,
      "calmar": 1.0
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 0.75,
      "sharpe": -3.67,
      "calmar": -3.67
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 0.18,
      "sharpe": -10.32,
      "calmar": -10.32
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 1.35,
      "sharpe": 0.23,
      "calmar": 0.23
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 4.72,
      "sharpe": 0.33,
      "calmar": 0.33
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 1.94,
      "sharpe": 1.68,
      "calmar": 1.68
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 0.06,
      "sharpe": -1.64,
      "calmar": -1.64
    }
  ],
  "news": [
    {
      "title": "国家发展改革委主任郑栅洁在《求是》杂志发文指出，“十五五”期间，要坚持问题导向、分类施策，强化破立并举、先立后破、有保有压，巩固提升我国传统产业在全球产业分工中的地位和竞争力。推动重点产业提质升级，强化产业调控，推动钢铁、石化、船舶等产业结构调整，推进机械装备、电子信息等全产业链系统创新，扩大轻工、纺织等优质产品供给，推进高端化、智能化、绿色化发展。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "10:30",
      "impact": "neutral"
    },
    {
      "title": "“明年PC还要继续涨价。”一位PC厂商高管对记者表示。经历了今年多轮产品调价后，消费电子厂商面临的成本压力并未消退。手机厂商也发出了类似的预警。今年以来，华为、小米、OPPO、vivo、荣耀等品牌先后调整部分产品售价，部分机型在售期间直接涨价。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "12:36",
      "impact": "neutral"
    },
    {
      "title": "本文来源：时代财经作者：赵薇白金蕾近日，中国民航局发布关于征求《中国民航局关于旅客携带充电宝乘机的规定（征求意见稿）》意见的函（下称“意见稿”），向社会公开征求意见。其中一条关于限制旅客携带充电宝的新规引发消费者热议。征求意见稿第六条提出，充电宝专用的强制性国家标准《移动电源安全技术规范》(GB47372-2026，下称“新国标”)已于2026年3月31日发布。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "12:17",
      "impact": "neutral"
    },
    {
      "title": "今年以来，券商加码境外业务的步伐明显加快。据券商中国记者统计，年内已有12家券商披露境外子公司增资进展，其中5家增资规模超过50亿元。与此同时，多家券商推进香港子公司设立或正式展业。券商分析师指出，券商密集补充境外平台资本实力的背后，国际业务正成为头部券商重要的收入增长来源。此外，境外业务范式正从经纪、投行等轻资产业务向做市、资本中介等重资本业务延伸。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "12:09",
      "impact": "neutral"
    },
    {
      "title": "12月16日，中机试验装备股份有限公司（简称“中机试验”）IPO申请迎来北京证券交易所（简称“北交所”）上市委审议。这家央企转制企业在挂牌新三板多年后，终于走到了A股IPO的门口。值得注意的是，中机试验本次拟上市募资1.22亿元，主要用于检测服务平台建设项目、试验装备研发及生产建设项目，为近期北交所募资规模较小的IPO项目之一。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "11:35",
      "impact": "neutral"
    },
    {
      "title": "据工业和信息化部消息，我国生物制造发展环境不断优化，产业规模持续壮大，截至目前，全国生物制造产业总规模突破1.25万亿元，我国生物制造产业不断取得新成就。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "11:27",
      "impact": "neutral"
    },
    {
      "title": "记者从12月16日于浙江杭州举行的全国生育支持工作经验交流会上获悉，两年来，全国已累计审核发放育儿补贴超6000万人次。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "11:25",
      "impact": "neutral"
    },
    {
      "title": "记者辛圆国家发改委主任郑栅洁在《求是》杂志发文提到，制造业是实体经济的主体，是现代化产业体系的筋骨，其发展水平直接决定产业体系的整体竞争力。郑栅洁指出，“十五五”期间，要坚持问题导向、分类施策，强化破立并举、先立后破、有保有压，巩固提升我国传统产业在全球产业分工中的地位和竞争力。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "11:10",
      "impact": "neutral"
    },
    {
      "title": "中经记者郝亚娟杨井鑫上海北京报道近日召开的中央经济工作会议再次强调“把实施扩大内需战略和就业优先战略摆在突出位置”。多位受访专家指出，中央经济工作会议进一步突出就业的重要性，意味着促消费政策更加注重“就业—收入—消费”的长效传导机制。与此同时，服务消费兼具扩大内需和吸纳就业的双重作用，有望成为促进就业与消费良性循环的重要抓手。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "11:01",
      "impact": "neutral"
    },
    {
      "title": "12月16日，国务院台办举行例行新闻发布会，有记者就上海台北城市论坛今天在台北举行相关问题提问。对此，发言人陈斌华表示，要和平、要发展、要交流、要合作，是两岸同胞的共同愿望，也是台湾社会的主流民意。“双城论坛”是上海市与台北市之间重要的机制化交流平台，为促进两地各领域交流合作发挥了积极的作用。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "11:00",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 52,
    "label": "中性",
    "upDownRatio": "3,698/1,150",
    "boardUpRatio": "0/0"
  },
  "capitalDecoder": [],
  "fundCompare": [],
  "dcaSimulator": [],
  "styleRadar": [],
  "recommendations": [],
  "technicals": [],
  "macros": [],
  "prevDayData": {}
};
