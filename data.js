// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-23 17:10:26
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-23 17:10 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-23",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3578.63,
      "change": -24.43,
      "changePct": "-0.68%",
      "high": 3606.91,
      "low": 3568.37,
      "volume": 395535632.0,
      "amount": 591529820000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10437.29,
      "change": -184.08,
      "changePct": "-1.73%",
      "high": 10637.39,
      "low": 10415.49,
      "volume": 522800972.0,
      "amount": 719487470000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2227.33,
      "change": -57.51,
      "changePct": "-2.52%",
      "high": 2290.3,
      "low": 2222.1,
      "volume": 142916358.0,
      "amount": 323208170000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1246.21,
      "change": -34.14,
      "changePct": "-2.67%",
      "high": 1289.87,
      "low": 1242.98,
      "volume": 9946378.0,
      "amount": 79080740000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3929.45,
      "change": -27.1,
      "changePct": "-0.68%",
      "high": 3964.73,
      "low": 3915.95,
      "volume": 144927674.0,
      "amount": 366023440000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6376.7,
      "change": -108.48,
      "changePct": "-1.67%",
      "high": 6490.44,
      "low": 6362.81,
      "volume": 117686067.0,
      "amount": 206568840000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "2.29万亿",
      "label": "成交额",
      "rawAmount": 2285898480000.0,
      "change": ""
    },
    "upDown": {
      "val": "1,673/2,163",
      "label": "涨/跌家数",
      "rawUp": 1673,
      "rawDown": 2163,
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
    "totalInflow": 3.6,
    "totalOutflow": 0,
    "netFlow": 3.6,
    "netFlowTrend": [
      0.72,
      1.44,
      2.16,
      2.88,
      3.6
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
      "name": "银行",
      "inflow": 3.51,
      "pct": 1.33
    },
    {
      "name": "煤炭",
      "inflow": 1.01,
      "pct": 0.49
    },
    {
      "name": "基建",
      "inflow": -0.01,
      "pct": -0.1
    },
    {
      "name": "计算机",
      "inflow": -0.04,
      "pct": -2.22
    },
    {
      "name": "食品",
      "inflow": -0.08,
      "pct": -0.54
    },
    {
      "name": "农业",
      "inflow": -0.09,
      "pct": -0.28
    },
    {
      "name": "钢铁",
      "inflow": -0.14,
      "pct": -1.88
    },
    {
      "name": "游戏",
      "inflow": -0.17,
      "pct": -0.54
    },
    {
      "name": "新能源",
      "inflow": -0.17,
      "pct": -1.58
    },
    {
      "name": "家电",
      "inflow": -0.22,
      "pct": -0.92
    },
    {
      "name": "地产",
      "inflow": -0.28,
      "pct": -2.1
    },
    {
      "name": "新能源车",
      "inflow": -0.35,
      "pct": -1.45
    },
    {
      "name": "光伏",
      "inflow": -0.42,
      "pct": -1.88
    },
    {
      "name": "传媒",
      "inflow": -0.47,
      "pct": -0.27
    },
    {
      "name": "医药",
      "inflow": -0.67,
      "pct": -0.52
    },
    {
      "name": "有色",
      "inflow": -0.91,
      "pct": -1.06
    },
    {
      "name": "医疗",
      "inflow": -0.92,
      "pct": -1.17
    },
    {
      "name": "券商",
      "inflow": -1.13,
      "pct": -0.44
    },
    {
      "name": "创新药",
      "inflow": -1.18,
      "pct": -1.14
    },
    {
      "name": "白酒",
      "inflow": -2.03,
      "pct": -0.42
    }
  ],
  "sectors": [
    {
      "name": "银行",
      "code": "512800",
      "price": 0.911,
      "changePct": 1.33,
      "change": 0.012,
      "turnover": 11.69
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.221,
      "changePct": 0.49,
      "change": 0.006,
      "turnover": 3.37
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.954,
      "changePct": -0.1,
      "change": -0.001,
      "turnover": 0.02
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.751,
      "changePct": -0.27,
      "change": -0.002,
      "turnover": 1.56
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.717,
      "changePct": -0.28,
      "change": -0.002,
      "turnover": 0.3
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.473,
      "changePct": -0.42,
      "change": -0.002,
      "turnover": 6.77
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.457,
      "changePct": -0.44,
      "change": -0.002,
      "turnover": 3.77
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.383,
      "changePct": -0.52,
      "change": -0.002,
      "turnover": 2.22
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.917,
      "changePct": -0.54,
      "change": -0.005,
      "turnover": 0.55
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.548,
      "changePct": -0.54,
      "change": -0.003,
      "turnover": 0.26
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.406,
      "changePct": -0.92,
      "change": -0.013,
      "turnover": 0.75
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.308,
      "changePct": -1.06,
      "change": -0.014,
      "turnover": 3.04
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.78,
      "changePct": -1.14,
      "change": -0.009,
      "turnover": 3.93
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.339,
      "changePct": -1.17,
      "change": -0.004,
      "turnover": 3.08
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.221,
      "changePct": -1.45,
      "change": -0.018,
      "turnover": 1.17
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.801,
      "changePct": -1.58,
      "change": -0.029,
      "turnover": 0.58
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 0.989,
      "changePct": -1.88,
      "change": -0.019,
      "turnover": 0.45
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.627,
      "changePct": -1.88,
      "change": -0.012,
      "turnover": 1.39
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.024,
      "changePct": -2.1,
      "change": -0.022,
      "turnover": 0.94
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 0.969,
      "changePct": -2.22,
      "change": -0.022,
      "turnover": 0.14
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.94,
      "changePct": -2.29,
      "change": -0.022,
      "turnover": 1.67
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.746,
      "changePct": -2.74,
      "change": -0.021,
      "turnover": 9.77
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.808,
      "changePct": -2.77,
      "change": -0.023,
      "turnover": 4.94
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.368,
      "changePct": -2.84,
      "change": -0.04,
      "turnover": 0.71
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.574,
      "changePct": -2.88,
      "change": -0.017,
      "turnover": 0.59
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.745,
      "changePct": -2.99,
      "change": -0.023,
      "turnover": 1.06
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.376,
      "changePct": -4.33,
      "change": -0.017,
      "turnover": 21.47
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.586,
      "changePct": -4.4,
      "change": -0.027,
      "turnover": 5.65
    }
  ],
  "etfFlow": [
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.801,
      "changePct": -1.58,
      "amount": 0.58,
      "netFlow": -0.15
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.383,
      "changePct": -0.52,
      "amount": 2.22,
      "netFlow": -0.56
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.457,
      "changePct": -0.44,
      "amount": 3.77,
      "netFlow": -0.94
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.746,
      "changePct": -2.74,
      "amount": 9.77,
      "netFlow": -2.44
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.182,
      "changePct": -0.64,
      "amount": 10.59,
      "netFlow": -2.65
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.838,
      "changePct": -0.07,
      "amount": 27.85,
      "netFlow": -6.96
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.412,
      "changePct": -1.72,
      "amount": 29.17,
      "netFlow": -7.29
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.003,
      "changePct": -0.72,
      "amount": 58.32,
      "netFlow": -14.58
    },
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.317,
      "changePct": -2.66,
      "amount": 80.21,
      "netFlow": -20.05
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.892,
      "changePct": -0.71,
      "amount": 162.54,
      "netFlow": -40.64
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.003,
      "changePct": -0.72,
      "amount": 58.32,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.838,
      "changePct": -0.07,
      "amount": 27.85,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.412,
      "changePct": -1.72,
      "amount": 29.17,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.182,
      "changePct": -0.64,
      "amount": 10.59,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.892,
      "changePct": -0.71,
      "amount": 162.54,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "银行",
      "turnover": 11.69,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "煤炭",
      "turnover": 3.37,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "基建",
      "turnover": 0.02,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "传媒",
      "turnover": 1.56,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "农业",
      "turnover": 0.3,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "白酒",
      "turnover": 6.77,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 3.77,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医药",
      "turnover": 2.22,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "游戏",
      "turnover": 0.55,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "食品",
      "turnover": 0.26,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "家电",
      "turnover": 0.75,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 3.04,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 3.93,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 3.08,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源车",
      "turnover": 1.17,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.58,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.45,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "光伏",
      "turnover": 1.39,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "地产",
      "turnover": 0.94,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.14,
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
      "nav": 3.9676,
      "ret1w": -2.27,
      "ret1m": -2.74,
      "ret3m": 11.58,
      "ret6m": -17.03,
      "ret1y": -20.66,
      "ret2y": 2.7,
      "ret3y": 64.37
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.5073,
      "ret1w": -2.81,
      "ret1m": -7.94,
      "ret3m": -4.41,
      "ret6m": -40.46,
      "ret1y": -49.88,
      "ret2y": -36.26,
      "ret3y": -7.87
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.0279,
      "ret1w": -4.72,
      "ret1m": -14.19,
      "ret3m": 1.94,
      "ret6m": -50.72,
      "ret1y": -55.75,
      "ret2y": -18.27,
      "ret3y": 55.09
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.8052,
      "ret1w": -0.37,
      "ret1m": 0.02,
      "ret3m": 4.33,
      "ret6m": 15.96,
      "ret1y": 24.32,
      "ret2y": 1.07,
      "ret3y": 5.12
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.7739,
      "ret1w": -2.05,
      "ret1m": -3.62,
      "ret3m": -2.57,
      "ret6m": -11.72,
      "ret1y": -24.82,
      "ret2y": -33.95,
      "ret3y": -22.76
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.4278,
      "ret1w": -2.03,
      "ret1m": -2.73,
      "ret3m": -1.39,
      "ret6m": -10.41,
      "ret1y": -14.15,
      "ret2y": -31.13,
      "ret3y": 2.15
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.2677,
      "ret1w": 0.0,
      "ret1m": -0.46,
      "ret3m": 1.2,
      "ret6m": -1.4,
      "ret1y": 2.12,
      "ret2y": -2.15,
      "ret3y": 29.3
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.642,
      "ret1w": -1.5,
      "ret1m": -1.08,
      "ret3m": 6.55,
      "ret6m": -17.86,
      "ret1y": -24.85,
      "ret2y": -10.18,
      "ret3y": 21.27
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.0816,
      "ret1w": -1.7,
      "ret1m": -3.04,
      "ret3m": 1.24,
      "ret6m": -20.65,
      "ret1y": -26.64,
      "ret2y": -14.87,
      "ret3y": 2.81
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.421,
      "ret1w": -1.55,
      "ret1m": -3.0,
      "ret3m": 0.21,
      "ret6m": -30.55,
      "ret1y": -39.49,
      "ret2y": -0.53,
      "ret3y": 92.45
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.232,
      "ret1w": -0.32,
      "ret1m": 1.15,
      "ret3m": 6.76,
      "ret6m": 12.1,
      "ret1y": 22.1,
      "ret2y": 0.24,
      "ret3y": -3.22
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.13,
      "ret1w": -1.93,
      "ret1m": 1.14,
      "ret3m": 4.36,
      "ret6m": -13.56,
      "ret1y": -6.99,
      "ret2y": -13.06,
      "ret3y": 1.0
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.2187,
      "ret1w": -2.42,
      "ret1m": -10.54,
      "ret3m": 3.25,
      "ret6m": -31.33,
      "ret1y": -51.23,
      "ret2y": -60.67,
      "ret3y": -38.77
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9322,
      "ret1w": -0.36,
      "ret1m": 0.05,
      "ret3m": 3.34,
      "ret6m": 1.77,
      "ret1y": 5.96,
      "ret2y": -3.6,
      "ret3y": 0.48
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.3813,
      "ret1w": -1.65,
      "ret1m": -2.59,
      "ret3m": 3.9,
      "ret6m": -18.83,
      "ret1y": -24.21,
      "ret2y": -12.23,
      "ret3y": 17.22
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.2978,
      "ret1w": -3.95,
      "ret1m": -9.62,
      "ret3m": 3.37,
      "ret6m": -47.48,
      "ret1y": -61.24,
      "ret2y": -16.91,
      "ret3y": 35.27
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6577,
      "ret1w": -0.01,
      "ret1m": 0.47,
      "ret3m": 5.28,
      "ret6m": 2.05,
      "ret1y": 8.13,
      "ret2y": -0.14,
      "ret3y": 9.9
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.894,
      "ret1w": -1.11,
      "ret1m": -0.89,
      "ret3m": 2.29,
      "ret6m": -15.66,
      "ret1y": 0.11,
      "ret2y": -13.2,
      "ret3y": -13.37
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.528,
      "ret1w": 0.53,
      "ret1m": 1.0,
      "ret3m": 4.44,
      "ret6m": 11.09,
      "ret1y": 14.51,
      "ret2y": 4.96,
      "ret3y": 17.06
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1614,
      "ret1w": -1.34,
      "ret1m": -2.33,
      "ret3m": 2.87,
      "ret6m": -13.7,
      "ret1y": -11.0,
      "ret2y": -2.75,
      "ret3y": 31.72
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9308,
      "ret1w": -2.21,
      "ret1m": -5.12,
      "ret3m": 2.56,
      "ret6m": -26.23,
      "ret1y": -35.33,
      "ret2y": -21.6,
      "ret3y": -0.36
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 0.9914,
      "ret1w": -2.21,
      "ret1m": -5.11,
      "ret3m": 2.6,
      "ret6m": -26.15,
      "ret1y": -35.2,
      "ret2y": -21.3,
      "ret3y": 0.44
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.028,
      "ret1w": -0.06,
      "ret1m": 0.22,
      "ret3m": -0.24,
      "ret6m": -4.66,
      "ret1y": -7.4,
      "ret2y": -4.66,
      "ret3y": -0.57
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0044,
      "ret1w": -0.06,
      "ret1m": 0.23,
      "ret3m": -0.19,
      "ret6m": -4.52,
      "ret1y": -7.13,
      "ret2y": -4.09,
      "ret3y": 0.63
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7112,
      "ret1w": 0.06,
      "ret1m": -0.01,
      "ret3m": 1.99,
      "ret6m": 0.31,
      "ret1y": -1.51,
      "ret2y": -11.76,
      "ret3y": 0.88
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7304,
      "ret1w": 0.07,
      "ret1m": 0.01,
      "ret3m": 2.05,
      "ret6m": 0.44,
      "ret1y": -1.24,
      "ret2y": -11.32,
      "ret3y": 1.9
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.8486,
      "ret1w": -2.51,
      "ret1m": -6.8,
      "ret3m": -2.54,
      "ret6m": -36.07,
      "ret1y": -46.34,
      "ret2y": -10.12,
      "ret3y": 61.48
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2407,
      "ret1w": -1.16,
      "ret1m": -1.19,
      "ret3m": 2.49,
      "ret6m": -11.67,
      "ret1y": -14.2,
      "ret2y": 2.7,
      "ret3y": 44.62
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6896,
      "ret1w": -1.15,
      "ret1m": -0.3,
      "ret3m": 2.48,
      "ret6m": -5.57,
      "ret1y": -15.18,
      "ret2y": -16.45,
      "ret3y": -2.0
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.7972,
      "ret1w": -1.49,
      "ret1m": -1.2,
      "ret3m": 1.82,
      "ret6m": -12.28,
      "ret1y": -19.54,
      "ret2y": 20.65,
      "ret3y": 80.19
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4299,
      "ret1w": -0.85,
      "ret1m": -3.02,
      "ret3m": -3.95,
      "ret6m": -15.89,
      "ret1y": -29.81,
      "ret2y": -7.15,
      "ret3y": 16.35
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4387,
      "ret1w": -0.84,
      "ret1m": -3.01,
      "ret3m": -3.92,
      "ret6m": -15.8,
      "ret1y": -29.66,
      "ret2y": -6.78,
      "ret3y": 17.3
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.254,
      "ret1w": -0.15,
      "ret1m": -0.56,
      "ret3m": -0.31,
      "ret6m": -1.03,
      "ret1y": -0.21,
      "ret2y": -2.69,
      "ret3y": -1.51
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0738,
      "ret1w": -0.01,
      "ret1m": -0.33,
      "ret3m": 1.97,
      "ret6m": -3.73,
      "ret1y": -2.67,
      "ret2y": -8.89,
      "ret3y": 3.55
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合A",
      "type": "混合型",
      "nav": 1.1666,
      "ret1w": -0.43,
      "ret1m": -0.29,
      "ret3m": 0.27,
      "ret6m": -15.45,
      "ret1y": -29.39,
      "ret2y": -22.83,
      "ret3y": -17.75
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.6331,
      "ret1w": -1.17,
      "ret1m": -3.49,
      "ret3m": -0.33,
      "ret6m": -12.62,
      "ret1y": -11.47,
      "ret2y": -8.14,
      "ret3y": 22.43
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.053,
      "ret1w": -2.24,
      "ret1m": -7.02,
      "ret3m": 1.03,
      "ret6m": -39.92,
      "ret1y": -56.77,
      "ret2y": -15.55,
      "ret3y": 64.24
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.6094,
      "ret1w": 0.9,
      "ret1m": 0.57,
      "ret3m": 1.09,
      "ret6m": 7.97,
      "ret1y": 12.36,
      "ret2y": 9.85,
      "ret3y": 8.71
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.4729,
      "ret1w": -3.78,
      "ret1m": -6.71,
      "ret3m": 3.32,
      "ret6m": -22.73,
      "ret1y": -42.42,
      "ret2y": -15.05,
      "ret3y": -17.63
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 7.854,
      "ret1w": -3.81,
      "ret1m": -10.92,
      "ret3m": -4.31,
      "ret6m": -47.88,
      "ret1y": -56.54,
      "ret2y": -6.31,
      "ret3y": 71.22
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0388,
      "ret1w": -0.11,
      "ret1m": -0.32,
      "ret3m": -0.45,
      "ret6m": -2.67,
      "ret1y": -4.21,
      "ret2y": -1.89,
      "ret3y": 0.55
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.0865,
      "ret1w": -0.11,
      "ret1m": -0.32,
      "ret3m": -0.43,
      "ret6m": -2.65,
      "ret1y": -4.13,
      "ret2y": -1.68,
      "ret3y": 1.15
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0681,
      "ret1w": 0.02,
      "ret1m": -0.06,
      "ret3m": 0.1,
      "ret6m": 0.21,
      "ret1y": 0.61,
      "ret2y": 1.45,
      "ret3y": 2.31
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1023,
      "ret1w": 0.01,
      "ret1m": -0.05,
      "ret3m": 0.01,
      "ret6m": 0.22,
      "ret1y": 0.57,
      "ret2y": 1.42,
      "ret3y": 3.47
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1125,
      "ret1w": 0.02,
      "ret1m": -0.04,
      "ret3m": 0.04,
      "ret6m": 0.28,
      "ret1y": 0.69,
      "ret2y": 1.64,
      "ret3y": 3.9
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0802,
      "ret1w": 0.01,
      "ret1m": -0.05,
      "ret3m": 0.19,
      "ret6m": 0.32,
      "ret1y": 0.68,
      "ret2y": 1.46,
      "ret3y": 2.11
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0957,
      "ret1w": 0.01,
      "ret1m": -0.04,
      "ret3m": 0.22,
      "ret6m": 0.39,
      "ret1y": 0.83,
      "ret2y": 1.77,
      "ret3y": 2.76
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 0.992,
      "ret1w": -0.46,
      "ret1m": -0.97,
      "ret3m": 0.46,
      "ret6m": -7.32,
      "ret1y": -10.46,
      "ret2y": -2.81,
      "ret3y": 1.97
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1405,
      "ret1w": -0.62,
      "ret1m": -1.02,
      "ret3m": 1.06,
      "ret6m": -7.42,
      "ret1y": -10.55,
      "ret2y": -5.48,
      "ret3y": -3.64
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 0.9995,
      "ret1w": -0.47,
      "ret1m": -0.95,
      "ret3m": 0.49,
      "ret6m": -7.22,
      "ret1y": -10.29,
      "ret2y": -2.42,
      "ret3y": 2.79
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0443,
      "ret1w": 0.03,
      "ret1m": -0.05,
      "ret3m": -0.02,
      "ret6m": 0.09,
      "ret1y": 0.51,
      "ret2y": 1.46,
      "ret3y": 3.06
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0863,
      "ret1w": -0.32,
      "ret1m": -0.89,
      "ret3m": 0.41,
      "ret6m": -7.78,
      "ret1y": -9.63,
      "ret2y": -8.58,
      "ret3y": -2.07
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.2008,
      "ret1w": -0.03,
      "ret1m": -0.09,
      "ret3m": 0.11,
      "ret6m": -0.52,
      "ret1y": -2.04,
      "ret2y": 0.27,
      "ret3y": 8.9
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1153,
      "ret1w": -0.21,
      "ret1m": -0.48,
      "ret3m": 0.28,
      "ret6m": -2.14,
      "ret1y": -4.36,
      "ret2y": -0.14,
      "ret3y": 5.72
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1867,
      "ret1w": -0.21,
      "ret1m": -0.48,
      "ret3m": 0.31,
      "ret6m": -2.04,
      "ret1y": -4.17,
      "ret2y": 0.25,
      "ret3y": 6.6
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.753,
      "ret1w": -4.68,
      "ret1m": 6.63,
      "ret3m": 13.83,
      "ret6m": -30.93,
      "ret1y": -40.46,
      "ret2y": 24.06,
      "ret3y": 73.39
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.8468,
      "ret1w": -0.4,
      "ret1m": 5.09,
      "ret3m": 5.25,
      "ret6m": -6.09,
      "ret1y": -2.44,
      "ret2y": 1.48,
      "ret3y": 22.67
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.1399,
      "ret1w": -2.59,
      "ret1m": 7.6,
      "ret3m": 14.55,
      "ret6m": -15.28,
      "ret1y": -10.7,
      "ret2y": 3.9,
      "ret3y": 29.71
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.1205,
      "ret1w": -1.58,
      "ret1m": 5.12,
      "ret3m": 3.74,
      "ret6m": -23.32,
      "ret1y": -31.79,
      "ret2y": 9.17,
      "ret3y": 40.79
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.215,
      "ret1w": -0.26,
      "ret1m": 4.18,
      "ret3m": 4.2,
      "ret6m": -8.13,
      "ret1y": -10.01,
      "ret2y": -5.2,
      "ret3y": 6.2
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.1122,
      "ret1w": -3.75,
      "ret1m": 3.76,
      "ret3m": 8.13,
      "ret6m": -29.08,
      "ret1y": -37.88,
      "ret2y": 19.79,
      "ret3y": 80.1
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.3992,
      "ret1w": 0.5,
      "ret1m": 4.93,
      "ret3m": 4.68,
      "ret6m": -12.07,
      "ret1y": -3.02,
      "ret2y": 5.28,
      "ret3y": 47.38
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4733,
      "ret1w": -1.14,
      "ret1m": 3.51,
      "ret3m": 2.78,
      "ret6m": -16.9,
      "ret1y": -17.5,
      "ret2y": 3.09,
      "ret3y": 33.45
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1127,
      "ret1w": -1.2,
      "ret1m": 2.75,
      "ret3m": 2.68,
      "ret6m": -16.07,
      "ret1y": -19.67,
      "ret2y": -4.31,
      "ret3y": 16.51
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.304,
      "ret1w": 0.62,
      "ret1m": 2.19,
      "ret3m": 4.32,
      "ret6m": 3.82,
      "ret1y": -0.69,
      "ret2y": 8.04,
      "ret3y": -1.58
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.1521,
      "ret1w": -1.82,
      "ret1m": 4.72,
      "ret3m": 6.79,
      "ret6m": -21.34,
      "ret1y": -32.77,
      "ret2y": 9.5,
      "ret3y": 29.79
    },
    {
      "code": "241001",
      "name": "华宝海外中国成长混合",
      "type": "QDII",
      "nav": 1.29,
      "ret1w": -0.31,
      "ret1m": 3.53,
      "ret3m": 4.28,
      "ret6m": -14.0,
      "ret1y": -32.57,
      "ret2y": -11.22,
      "ret3y": 21.13
    },
    {
      "code": "206011",
      "name": "鹏华美国房地产(QDII)",
      "type": "QDII",
      "nav": 0.89,
      "ret1w": 0.34,
      "ret1m": 1.25,
      "ret3m": 1.71,
      "ret6m": -0.56,
      "ret1y": -5.02,
      "ret2y": 1.02,
      "ret3y": -10.19
    },
    {
      "code": "206006",
      "name": "鹏华全球中短债债券A类人民币(QDII)",
      "type": "QDII",
      "nav": 0.5366,
      "ret1w": -0.04,
      "ret1m": -0.43,
      "ret3m": -0.56,
      "ret6m": -2.17,
      "ret1y": -3.18,
      "ret2y": -5.29,
      "ret3y": 0.52
    },
    {
      "code": "202801",
      "name": "南方全球精选配置股票(QDII-FOF)A(人民币)",
      "type": "QDII",
      "nav": 0.9195,
      "ret1w": 0.05,
      "ret1m": 1.58,
      "ret3m": 1.77,
      "ret6m": -9.49,
      "ret1y": -11.56,
      "ret2y": -7.35,
      "ret3y": 4.94
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0169,
      "ret1w": 0.04,
      "ret1m": 0.03,
      "ret3m": 0.35,
      "ret6m": 0.74,
      "ret1y": 1.3,
      "ret2y": 2.7,
      "ret3y": 3.13
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0045,
      "ret1w": 0.03,
      "ret1m": 0.03,
      "ret3m": 0.34,
      "ret6m": 0.77,
      "ret1y": 1.3,
      "ret2y": 2.76,
      "ret3y": 3.28
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.169,
      "ret1w": -1.27,
      "ret1m": -2.66,
      "ret3m": -0.85,
      "ret6m": -16.56,
      "ret1y": -25.59,
      "ret2y": -17.5,
      "ret3y": -4.02
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.145,
      "ret1w": -1.7,
      "ret1m": -3.42,
      "ret3m": -0.33,
      "ret6m": -23.42,
      "ret1y": -31.77,
      "ret2y": -20.7,
      "ret3y": 1.71
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3839,
      "ret1w": -0.32,
      "ret1m": -0.05,
      "ret3m": 2.62,
      "ret6m": -15.05,
      "ret1y": -18.19,
      "ret2y": -12.63,
      "ret3y": 33.07
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数C",
      "type": "指数型",
      "nav": 1.7958,
      "ret1w": -0.69,
      "ret1m": -1.42,
      "ret3m": -0.17,
      "ret6m": -15.48,
      "ret1y": -20.5,
      "ret2y": -9.57,
      "ret3y": 5.44
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数A",
      "type": "指数型",
      "nav": 1.8495,
      "ret1w": -0.69,
      "ret1m": -1.41,
      "ret3m": -0.13,
      "ret6m": -15.39,
      "ret1y": -20.35,
      "ret2y": -9.2,
      "ret3y": 6.29
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.6643,
      "ret1w": -1.59,
      "ret1m": -2.7,
      "ret3m": 3.94,
      "ret6m": -17.25,
      "ret1y": -25.33,
      "ret2y": -10.9,
      "ret3y": 10.84
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5513,
      "ret1w": -0.65,
      "ret1m": -1.5,
      "ret3m": -0.67,
      "ret6m": -12.19,
      "ret1y": -18.41,
      "ret2y": -13.04,
      "ret3y": 2.67
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4187,
      "ret1w": -1.42,
      "ret1m": -2.54,
      "ret3m": 3.17,
      "ret6m": -9.79,
      "ret1y": -13.05,
      "ret2y": -5.05,
      "ret3y": 18.65
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4029,
      "ret1w": -1.88,
      "ret1m": -4.88,
      "ret3m": -2.55,
      "ret6m": -28.15,
      "ret1y": -39.41,
      "ret2y": -22.23,
      "ret3y": 2.35
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.9845,
      "ret1w": -0.03,
      "ret1m": -0.01,
      "ret3m": -0.4,
      "ret6m": -5.53,
      "ret1y": -3.31,
      "ret2y": -10.16,
      "ret3y": 4.54
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4409,
      "ret1w": 0.33,
      "ret1m": 1.18,
      "ret3m": 1.93,
      "ret6m": -3.31,
      "ret1y": -0.39,
      "ret2y": 1.49,
      "ret3y": 28.81
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.2153,
      "ret1w": -1.13,
      "ret1m": 6.81,
      "ret3m": 9.28,
      "ret6m": -9.83,
      "ret1y": -9.58,
      "ret2y": 2.52,
      "ret3y": 17.52
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.0958,
      "ret1w": -1.36,
      "ret1m": -3.41,
      "ret3m": -1.95,
      "ret6m": -22.94,
      "ret1y": -32.78,
      "ret2y": -21.51,
      "ret3y": 0.04
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9522,
      "ret1w": 0.82,
      "ret1m": 0.55,
      "ret3m": 5.79,
      "ret6m": -20.49,
      "ret1y": -30.61,
      "ret2y": -13.77,
      "ret3y": 7.85
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9559,
      "ret1w": 0.81,
      "ret1m": 0.56,
      "ret3m": 5.81,
      "ret6m": -20.34,
      "ret1y": -30.37,
      "ret2y": -13.68,
      "ret3y": 7.56
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2059,
      "ret1w": -0.54,
      "ret1m": -0.18,
      "ret3m": 3.13,
      "ret6m": -14.55,
      "ret1y": -26.23,
      "ret2y": -12.65,
      "ret3y": 5.73
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.235,
      "ret1w": -0.53,
      "ret1m": -0.17,
      "ret3m": 3.17,
      "ret6m": -14.46,
      "ret1y": -26.08,
      "ret2y": -12.3,
      "ret3y": 6.58
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.6614,
      "ret1w": -3.73,
      "ret1m": -4.61,
      "ret3m": 6.74,
      "ret6m": -18.21,
      "ret1y": -36.2,
      "ret2y": -13.15,
      "ret3y": 15.2
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1509,
      "ret1w": -0.02,
      "ret1m": -0.18,
      "ret3m": -0.1,
      "ret6m": -1.13,
      "ret1y": -1.53,
      "ret2y": 0.17,
      "ret3y": 3.36
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1716,
      "ret1w": -0.02,
      "ret1m": -0.18,
      "ret3m": -0.07,
      "ret6m": -1.06,
      "ret1y": -1.39,
      "ret2y": 0.47,
      "ret3y": 3.99
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0891,
      "ret1w": 0.01,
      "ret1m": -0.06,
      "ret3m": 0.12,
      "ret6m": 0.29,
      "ret1y": 0.76,
      "ret2y": 1.76,
      "ret3y": 2.9
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4109,
      "ret1w": 0.04,
      "ret1m": -0.06,
      "ret3m": 0.05,
      "ret6m": 0.09,
      "ret1y": 0.21,
      "ret2y": 0.49,
      "ret3y": 2.87
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.465,
      "ret1w": 0.05,
      "ret1m": -0.05,
      "ret3m": 0.08,
      "ret6m": 0.19,
      "ret1y": 0.4,
      "ret2y": 0.9,
      "ret3y": 3.69
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.7566,
      "ret1w": -1.33,
      "ret1m": -3.65,
      "ret3m": -1.52,
      "ret6m": -17.54,
      "ret1y": -19.9,
      "ret2y": -0.18,
      "ret3y": 22.96
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9283,
      "ret1w": -1.48,
      "ret1m": -3.82,
      "ret3m": -0.6,
      "ret6m": -24.07,
      "ret1y": -26.94,
      "ret2y": -18.9,
      "ret3y": -3.07
    }
  ],
  "fundHistories": {
    "671030": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 4.0795
      },
      {
        "date": "2026-12-17",
        "nav": 4.0968
      },
      {
        "date": "2026-12-18",
        "nav": 3.994
      },
      {
        "date": "2026-12-21",
        "nav": 4.1256
      },
      {
        "date": "2026-12-22",
        "nav": 4.0599
      },
      {
        "date": "2026-12-23",
        "nav": 3.9676
      }
    ],
    "580008": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.7236
      },
      {
        "date": "2026-12-17",
        "nav": 2.7513
      },
      {
        "date": "2026-12-18",
        "nav": 2.735
      },
      {
        "date": "2026-12-21",
        "nav": 2.7099
      },
      {
        "date": "2026-12-22",
        "nav": 2.5797
      },
      {
        "date": "2026-12-23",
        "nav": 2.5073
      }
    ],
    "540010": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 3.5287
      },
      {
        "date": "2026-12-17",
        "nav": 3.582
      },
      {
        "date": "2026-12-18",
        "nav": 3.5038
      },
      {
        "date": "2026-12-21",
        "nav": 3.4639
      },
      {
        "date": "2026-12-22",
        "nav": 3.1778
      },
      {
        "date": "2026-12-23",
        "nav": 3.0279
      }
    ],
    "540009": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.805
      },
      {
        "date": "2026-12-17",
        "nav": 0.8
      },
      {
        "date": "2026-12-18",
        "nav": 0.8048
      },
      {
        "date": "2026-12-21",
        "nav": 0.8014
      },
      {
        "date": "2026-12-22",
        "nav": 0.8082
      },
      {
        "date": "2026-12-23",
        "nav": 0.8052
      }
    ],
    "540008": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.8406
      },
      {
        "date": "2026-12-17",
        "nav": 1.8039
      },
      {
        "date": "2026-12-18",
        "nav": 1.772
      },
      {
        "date": "2026-12-21",
        "nav": 1.8321
      },
      {
        "date": "2026-12-22",
        "nav": 1.8111
      },
      {
        "date": "2026-12-23",
        "nav": 1.7739
      }
    ],
    "540007": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.4959
      },
      {
        "date": "2026-12-17",
        "nav": 2.4804
      },
      {
        "date": "2026-12-18",
        "nav": 2.4689
      },
      {
        "date": "2026-12-21",
        "nav": 2.4961
      },
      {
        "date": "2026-12-22",
        "nav": 2.4782
      },
      {
        "date": "2026-12-23",
        "nav": 2.4278
      }
    ],
    "540006": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 5.2921
      },
      {
        "date": "2026-12-17",
        "nav": 5.2691
      },
      {
        "date": "2026-12-18",
        "nav": 5.2558
      },
      {
        "date": "2026-12-21",
        "nav": 5.2791
      },
      {
        "date": "2026-12-22",
        "nav": 5.2677
      },
      {
        "date": "2026-12-23",
        "nav": 5.2677
      }
    ],
    "519975": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.66
      },
      {
        "date": "2026-12-17",
        "nav": 1.666
      },
      {
        "date": "2026-12-18",
        "nav": 1.655
      },
      {
        "date": "2026-12-21",
        "nav": 1.679
      },
      {
        "date": "2026-12-22",
        "nav": 1.667
      },
      {
        "date": "2026-12-23",
        "nav": 1.642
      }
    ],
    "519965": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.1155
      },
      {
        "date": "2026-12-17",
        "nav": 1.1182
      },
      {
        "date": "2026-12-18",
        "nav": 1.1113
      },
      {
        "date": "2026-12-21",
        "nav": 1.1191
      },
      {
        "date": "2026-12-22",
        "nav": 1.1003
      },
      {
        "date": "2026-12-23",
        "nav": 1.0816
      }
    ],
    "519935": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.496
      },
      {
        "date": "2026-12-17",
        "nav": 2.51
      },
      {
        "date": "2026-12-18",
        "nav": 2.499
      },
      {
        "date": "2026-12-21",
        "nav": 2.512
      },
      {
        "date": "2026-12-22",
        "nav": 2.459
      },
      {
        "date": "2026-12-23",
        "nav": 2.421
      }
    ],
    "519714": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.218
      },
      {
        "date": "2026-12-17",
        "nav": 1.21
      },
      {
        "date": "2026-12-18",
        "nav": 1.218
      },
      {
        "date": "2026-12-21",
        "nav": 1.224
      },
      {
        "date": "2026-12-22",
        "nav": 1.236
      },
      {
        "date": "2026-12-23",
        "nav": 1.232
      }
    ],
    "519673": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.106
      },
      {
        "date": "2026-12-17",
        "nav": 2.13
      },
      {
        "date": "2026-12-18",
        "nav": 2.118
      },
      {
        "date": "2026-12-21",
        "nav": 2.197
      },
      {
        "date": "2026-12-22",
        "nav": 2.172
      },
      {
        "date": "2026-12-23",
        "nav": 2.13
      }
    ],
    "519606": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.3623
      },
      {
        "date": "2026-12-17",
        "nav": 1.3395
      },
      {
        "date": "2026-12-18",
        "nav": 1.3403
      },
      {
        "date": "2026-12-21",
        "nav": 1.3235
      },
      {
        "date": "2026-12-22",
        "nav": 1.2489
      },
      {
        "date": "2026-12-23",
        "nav": 1.2187
      }
    ],
    "519193": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.9313
      },
      {
        "date": "2026-12-17",
        "nav": 1.9183
      },
      {
        "date": "2026-12-18",
        "nav": 1.9269
      },
      {
        "date": "2026-12-21",
        "nav": 1.9225
      },
      {
        "date": "2026-12-22",
        "nav": 1.9392
      },
      {
        "date": "2026-12-23",
        "nav": 1.9322
      }
    ],
    "501219": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.418
      },
      {
        "date": "2026-12-17",
        "nav": 1.4226
      },
      {
        "date": "2026-12-18",
        "nav": 1.4113
      },
      {
        "date": "2026-12-21",
        "nav": 1.4287
      },
      {
        "date": "2026-12-22",
        "nav": 1.4045
      },
      {
        "date": "2026-12-23",
        "nav": 1.3813
      }
    ],
    "501201": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.4359
      },
      {
        "date": "2026-12-17",
        "nav": 1.4434
      },
      {
        "date": "2026-12-18",
        "nav": 1.4153
      },
      {
        "date": "2026-12-21",
        "nav": 1.4174
      },
      {
        "date": "2026-12-22",
        "nav": 1.3512
      },
      {
        "date": "2026-12-23",
        "nav": 1.2978
      }
    ],
    "450009": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.6452
      },
      {
        "date": "2026-12-17",
        "nav": 2.6416
      },
      {
        "date": "2026-12-18",
        "nav": 2.6369
      },
      {
        "date": "2026-12-21",
        "nav": 2.6377
      },
      {
        "date": "2026-12-22",
        "nav": 2.6579
      },
      {
        "date": "2026-12-23",
        "nav": 2.6577
      }
    ],
    "399011": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.902
      },
      {
        "date": "2026-12-17",
        "nav": 0.896
      },
      {
        "date": "2026-12-18",
        "nav": 0.904
      },
      {
        "date": "2026-12-21",
        "nav": 0.918
      },
      {
        "date": "2026-12-22",
        "nav": 0.904
      },
      {
        "date": "2026-12-23",
        "nav": 0.894
      }
    ],
    "376510": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.5029
      },
      {
        "date": "2026-12-17",
        "nav": 2.488
      },
      {
        "date": "2026-12-18",
        "nav": 2.5012
      },
      {
        "date": "2026-12-21",
        "nav": 2.4858
      },
      {
        "date": "2026-12-22",
        "nav": 2.5146
      },
      {
        "date": "2026-12-23",
        "nav": 2.528
      }
    ],
    "360001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.1891
      },
      {
        "date": "2026-12-17",
        "nav": 1.1898
      },
      {
        "date": "2026-12-18",
        "nav": 1.1841
      },
      {
        "date": "2026-12-21",
        "nav": 1.1894
      },
      {
        "date": "2026-12-22",
        "nav": 1.1772
      },
      {
        "date": "2026-12-23",
        "nav": 1.1614
      }
    ],
    "970185": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.981
      },
      {
        "date": "2026-12-17",
        "nav": 0.9825
      },
      {
        "date": "2026-12-18",
        "nav": 0.9762
      },
      {
        "date": "2026-12-21",
        "nav": 0.9765
      },
      {
        "date": "2026-12-22",
        "nav": 0.9518
      },
      {
        "date": "2026-12-23",
        "nav": 0.9308
      }
    ],
    "970184": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.0448
      },
      {
        "date": "2026-12-17",
        "nav": 1.0463
      },
      {
        "date": "2026-12-18",
        "nav": 1.0397
      },
      {
        "date": "2026-12-21",
        "nav": 1.04
      },
      {
        "date": "2026-12-22",
        "nav": 1.0138
      },
      {
        "date": "2026-12-23",
        "nav": 0.9914
      }
    ],
    "970121": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.0257
      },
      {
        "date": "2026-12-17",
        "nav": 1.0252
      },
      {
        "date": "2026-12-18",
        "nav": 1.027
      },
      {
        "date": "2026-12-21",
        "nav": 1.0267
      },
      {
        "date": "2026-12-22",
        "nav": 1.0286
      },
      {
        "date": "2026-12-23",
        "nav": 1.028
      }
    ],
    "970119": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.0021
      },
      {
        "date": "2026-12-17",
        "nav": 1.0016
      },
      {
        "date": "2026-12-18",
        "nav": 1.0034
      },
      {
        "date": "2026-12-21",
        "nav": 1.0031
      },
      {
        "date": "2026-12-22",
        "nav": 1.005
      },
      {
        "date": "2026-12-23",
        "nav": 1.0044
      }
    ],
    "970069": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.7113
      },
      {
        "date": "2026-12-17",
        "nav": 0.7058
      },
      {
        "date": "2026-12-18",
        "nav": 0.7104
      },
      {
        "date": "2026-12-21",
        "nav": 0.7053
      },
      {
        "date": "2026-12-22",
        "nav": 0.7108
      },
      {
        "date": "2026-12-23",
        "nav": 0.7112
      }
    ],
    "970067": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.7303
      },
      {
        "date": "2026-12-17",
        "nav": 0.7247
      },
      {
        "date": "2026-12-18",
        "nav": 0.7294
      },
      {
        "date": "2026-12-21",
        "nav": 0.7243
      },
      {
        "date": "2026-12-22",
        "nav": 0.7299
      },
      {
        "date": "2026-12-23",
        "nav": 0.7304
      }
    ],
    "959991": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.9835
      },
      {
        "date": "2026-12-17",
        "nav": 2.0021
      },
      {
        "date": "2026-12-18",
        "nav": 1.9777
      },
      {
        "date": "2026-12-21",
        "nav": 1.9713
      },
      {
        "date": "2026-12-22",
        "nav": 1.8962
      },
      {
        "date": "2026-12-23",
        "nav": 1.8486
      }
    ],
    "952099": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.2678
      },
      {
        "date": "2026-12-17",
        "nav": 2.2658
      },
      {
        "date": "2026-12-18",
        "nav": 2.2625
      },
      {
        "date": "2026-12-21",
        "nav": 2.2888
      },
      {
        "date": "2026-12-22",
        "nav": 2.2671
      },
      {
        "date": "2026-12-23",
        "nav": 2.2407
      }
    ],
    "952035": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.6917
      },
      {
        "date": "2026-12-17",
        "nav": 0.6956
      },
      {
        "date": "2026-12-18",
        "nav": 0.6923
      },
      {
        "date": "2026-12-21",
        "nav": 0.7026
      },
      {
        "date": "2026-12-22",
        "nav": 0.6976
      },
      {
        "date": "2026-12-23",
        "nav": 0.6896
      }
    ],
    "952004": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 3.8432
      },
      {
        "date": "2026-12-17",
        "nav": 3.865
      },
      {
        "date": "2026-12-18",
        "nav": 3.8428
      },
      {
        "date": "2026-12-21",
        "nav": 3.9007
      },
      {
        "date": "2026-12-22",
        "nav": 3.8547
      },
      {
        "date": "2026-12-23",
        "nav": 3.7972
      }
    ],
    "881007": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.4433
      },
      {
        "date": "2026-12-17",
        "nav": 0.4412
      },
      {
        "date": "2026-12-18",
        "nav": 0.4411
      },
      {
        "date": "2026-12-21",
        "nav": 0.4379
      },
      {
        "date": "2026-12-22",
        "nav": 0.4336
      },
      {
        "date": "2026-12-23",
        "nav": 0.4299
      }
    ],
    "880007": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.4523
      },
      {
        "date": "2026-12-17",
        "nav": 0.4502
      },
      {
        "date": "2026-12-18",
        "nav": 0.4501
      },
      {
        "date": "2026-12-21",
        "nav": 0.4468
      },
      {
        "date": "2026-12-22",
        "nav": 0.4424
      },
      {
        "date": "2026-12-23",
        "nav": 0.4387
      }
    ],
    "770001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.2611
      },
      {
        "date": "2026-12-17",
        "nav": 1.2616
      },
      {
        "date": "2026-12-18",
        "nav": 1.2597
      },
      {
        "date": "2026-12-21",
        "nav": 1.2583
      },
      {
        "date": "2026-12-22",
        "nav": 1.2559
      },
      {
        "date": "2026-12-23",
        "nav": 1.254
      }
    ],
    "762001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.0774
      },
      {
        "date": "2026-12-17",
        "nav": 1.07
      },
      {
        "date": "2026-12-18",
        "nav": 1.0728
      },
      {
        "date": "2026-12-21",
        "nav": 1.0716
      },
      {
        "date": "2026-12-22",
        "nav": 1.0739
      },
      {
        "date": "2026-12-23",
        "nav": 1.0738
      }
    ],
    "750005": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.17
      },
      {
        "date": "2026-12-17",
        "nav": 1.1664
      },
      {
        "date": "2026-12-18",
        "nav": 1.1734
      },
      {
        "date": "2026-12-21",
        "nav": 1.1726
      },
      {
        "date": "2026-12-22",
        "nav": 1.1716
      },
      {
        "date": "2026-12-23",
        "nav": 1.1666
      }
    ],
    "750001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.7282
      },
      {
        "date": "2026-12-17",
        "nav": 2.7441
      },
      {
        "date": "2026-12-18",
        "nav": 2.7317
      },
      {
        "date": "2026-12-21",
        "nav": 2.7233
      },
      {
        "date": "2026-12-22",
        "nav": 2.6643
      },
      {
        "date": "2026-12-23",
        "nav": 2.6331
      }
    ],
    "740001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.208
      },
      {
        "date": "2026-12-17",
        "nav": 2.215
      },
      {
        "date": "2026-12-18",
        "nav": 2.192
      },
      {
        "date": "2026-12-21",
        "nav": 2.185
      },
      {
        "date": "2026-12-22",
        "nav": 2.1
      },
      {
        "date": "2026-12-23",
        "nav": 2.053
      }
    ],
    "730002": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.6003
      },
      {
        "date": "2026-12-17",
        "nav": 1.5887
      },
      {
        "date": "2026-12-18",
        "nav": 1.5942
      },
      {
        "date": "2026-12-21",
        "nav": 1.5827
      },
      {
        "date": "2026-12-22",
        "nav": 1.595
      },
      {
        "date": "2026-12-23",
        "nav": 1.6094
      }
    ],
    "730001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.5069
      },
      {
        "date": "2026-12-17",
        "nav": 0.5098
      },
      {
        "date": "2026-12-18",
        "nav": 0.499
      },
      {
        "date": "2026-12-21",
        "nav": 0.5076
      },
      {
        "date": "2026-12-22",
        "nav": 0.4915
      },
      {
        "date": "2026-12-23",
        "nav": 0.4729
      }
    ],
    "720001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 8.817
      },
      {
        "date": "2026-12-17",
        "nav": 8.958
      },
      {
        "date": "2026-12-18",
        "nav": 8.76
      },
      {
        "date": "2026-12-21",
        "nav": 8.744
      },
      {
        "date": "2026-12-22",
        "nav": 8.165
      },
      {
        "date": "2026-12-23",
        "nav": 7.854
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": 0.14,
      "nav": 3.9676,
      "price": 3.9676,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.4,
      "nav": 2.5073,
      "price": 2.5073,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": 0.71,
      "nav": 3.0279,
      "price": 3.0279,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": -0.0,
      "nav": 0.8052,
      "price": 0.8052,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": 0.18,
      "nav": 1.7739,
      "price": 1.7739,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": 0.14,
      "nav": 2.4278,
      "price": 2.4278,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": 0.02,
      "nav": 5.2677,
      "price": 5.2677,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": 0.05,
      "nav": 1.642,
      "price": 1.642,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": 0.15,
      "nav": 1.0816,
      "price": 1.0816,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": 0.15,
      "nav": 2.421,
      "price": 2.421,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.06,
      "nav": 1.232,
      "price": 1.232,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": -0.06,
      "nav": 2.13,
      "price": 2.13,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": 0.53,
      "nav": 1.2187,
      "price": 1.2187,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.0,
      "nav": 1.9322,
      "price": 1.9322,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": 0.13,
      "nav": 1.3813,
      "price": 1.3813,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": 0.48,
      "nav": 1.2978,
      "price": 1.2978,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.02,
      "nav": 2.6577,
      "price": 2.6577,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": 0.04,
      "nav": 0.894,
      "price": 0.894,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.05,
      "nav": 2.528,
      "price": 2.528,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": 0.12,
      "nav": 1.1614,
      "price": 1.1614,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 4.11,
      "sharpe": -2.67,
      "calmar": -2.67
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 11.91,
      "sharpe": -3.85,
      "calmar": -3.85
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 21.29,
      "sharpe": -2.91,
      "calmar": -2.91
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 0.03,
      "sharpe": 4.84,
      "calmar": 4.84
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 5.43,
      "sharpe": -2.88,
      "calmar": -2.88
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 4.09,
      "sharpe": -1.83,
      "calmar": -1.83
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.69,
      "sharpe": 0.39,
      "calmar": 0.39
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 1.62,
      "sharpe": -4.09,
      "calmar": -4.09
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 4.56,
      "sharpe": -3.31,
      "calmar": -3.31
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 4.5,
      "sharpe": -4.94,
      "calmar": -4.94
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 1.72,
      "sharpe": 3.59,
      "calmar": 3.59
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 1.71,
      "sharpe": -1.14,
      "calmar": -1.14
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 15.81,
      "sharpe": -3.3,
      "calmar": -3.3
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 0.08,
      "sharpe": 1.18,
      "calmar": 1.18
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 3.88,
      "sharpe": -3.19,
      "calmar": -3.19
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 14.43,
      "sharpe": -4.19,
      "calmar": -4.19
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.7,
      "sharpe": 1.49,
      "calmar": 1.49
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 1.33,
      "sharpe": 0.02,
      "calmar": 0.02
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 1.5,
      "sharpe": 2.42,
      "calmar": 2.42
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 3.5,
      "sharpe": -1.5,
      "calmar": -1.5
    }
  ],
  "news": [
    {
      "title": "近日，记者走进坐落于北京的一处词元算力枢纽监控室，其运转情况被转化为实时二维图景，在巨型屏幕展示，几名现场工作人员正持续监测各项运行指标。同时，机房中响起机柜高速运转的轰鸣声，直观映照出市场旺盛的词元需求。当前，国内词元经济正进入落地建设期，各地多点布局、错位竞争。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:29",
      "impact": "neutral"
    },
    {
      "title": "12月23日，国家医保局办公室公开发布关于印发《创新药等新上市药品首发价格挂网操作指引（试行）》（以下简称《操作指引》）的通知。这一文件与国家医保局此前发布的《关于建立创新药等新上市药品首发价格形成机制分类优化平台挂网服务的通知》配套，共分“分类办理”“申报资料”“首发价格稳定期”“受理和挂网”四章，自2027年1月1日起试行。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:25",
      "impact": "neutral"
    },
    {
      "title": "信息时报讯（记者李丹）昨日上午，广州市人民政府新闻办公室召开《广州市人工智能发展促进条例》（以下简称《条例》）新闻发布会。据悉，《条例》是广州市人大常委会2026年正式立法项目，也是系列产业立法中最重要的项目，将于明年元旦起施行。22条聚焦四个关键环节发布会介绍，《条例》于10月23日经市人大常委会审议通过，11月27日经省人大常委会批准，将于2027年1月1日起施行。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:21",
      "impact": "neutral"
    },
    {
      "title": "为提振民间投资、促进民营经济发展壮大，国家发改委等八部门联合印发《关于完善民营企业参与国家重大项目建设长效机制的实施方案》（下称《方案》），围绕明确参与重点、健全参与机制、保障合法权益、加强规范监管等方面提出针对性举措，支持民营企业融入和服务国家重大战略。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:17",
      "impact": "neutral"
    },
    {
      "title": "12月20日，新版《上海市出租汽车条例》正式施行，首次将巡游出租车、网约车、聚合平台纳入同一法规框架，开启“一法统管”的行业监管新阶段。新规刚刚施行，不少乘客反映高峰时段或偏远路段打车难、打车贵。另外一部分直接受影响的群体则是那些未落实双证合规的司机。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:15",
      "impact": "neutral"
    },
    {
      "title": "人工智能（AI）取代打工人后谁来交税？欧盟之后，英国也开始思考向AI征税的可能性。其中，最受关注的一项提议，就是对AI大模型消耗的词元（Token）征税，企业使用的AI算力越多，可能需要缴纳的税款也就越多。但有经济学家警告称，若AI推动收入从劳动者向拥有并运营相关技术的科技企业转移，国民经济中占比更高的收入将转而适用针对企业利润设置的更低税率，进而导致税基结构失衡。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:47",
      "impact": "neutral"
    },
    {
      "title": "12月29日，单抗类生物药首次全国联盟集采将在合肥开标。单抗类生物药是治疗恶性肿瘤等重大疾病的常用药品，群众对开展集采呼声较高。记者向医保部门有关专家了解了此次集采规则。问：启动全国集采的原因？答：生物医药领域是当前国内医药产业的重点方向，这几年来规模持续增长。近年来，国产单抗生物类似药陆续上市普及，群众对开展生物药集采呼声比较高。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:44",
      "impact": "neutral"
    },
    {
      "title": "多家沪市大消费公司回顾2026年经营成果、展望2027年计划中国基金报记者郑俊婷近期召开的中央经济工作会议提出，要整体优化扩大内需政策，推动消费扩容提质，加快培育银发经济、体验消费、文旅康养、家政服务等消费增长点，为大消费行业转型升级标定了航向。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:43",
      "impact": "neutral"
    },
    {
      "title": "12月23日，商务部消费促进司相关负责人对2026年前11个月国内消费运行态势作出官方解读，国内消费市场在复杂的外部环境和产业转型压力下，整体保持稳步扩容的基本盘。根据官方披露数据，前11个月全国社会消费商品和服务零售总额同比提升2.5%，消费市场的韧性特征进一步凸显。线上渠道对线下消费的托底作用在今年表现得尤为突出。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:39",
      "impact": "neutral"
    },
    {
      "title": "新修订的《上海市出租汽车条例》（以下简称《条例》）于10月20日正式施行，标志着上海出租汽车行业迈入巡游出租车与网约车一体化、法治化、规范化管理的全新发展阶段。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:38",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 45,
    "label": "中性",
    "upDownRatio": "1,673/2,163",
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
