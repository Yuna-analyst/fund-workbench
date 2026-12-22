// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-22 17:29:48
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-22 17:29 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-22",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3603.06,
      "change": -21.2,
      "changePct": "-0.58%",
      "high": 3627.82,
      "low": 3595.26,
      "volume": 409394689.0,
      "amount": 644187410000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10621.37,
      "change": -211.66,
      "changePct": "-1.95%",
      "high": 10871.72,
      "low": 10620.22,
      "volume": 539738464.0,
      "amount": 789826340000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2284.84,
      "change": -80.48,
      "changePct": "-3.40%",
      "high": 2380.04,
      "low": 2284.84,
      "volume": 153956179.0,
      "amount": 363548560000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1280.35,
      "change": -49.63,
      "changePct": "-3.73%",
      "high": 1334.82,
      "low": 1277.25,
      "volume": 11251900.0,
      "amount": 87603290000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3956.55,
      "change": -30.91,
      "changePct": "-0.78%",
      "high": 3992.63,
      "low": 3947.67,
      "volume": 148430715.0,
      "amount": 392555500000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6485.18,
      "change": -86.62,
      "changePct": "-1.32%",
      "high": 6596.64,
      "low": 6479.43,
      "volume": 125113742.0,
      "amount": 233234590000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "2.51万亿",
      "label": "成交额",
      "rawAmount": 2510955690000.0,
      "change": ""
    },
    "upDown": {
      "val": "1,432/2,284",
      "label": "涨/跌家数",
      "rawUp": 1432,
      "rawDown": 2284,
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
    "totalInflow": 6.06,
    "totalOutflow": 0,
    "netFlow": 6.06,
    "netFlowTrend": [
      1.21,
      2.42,
      3.64,
      4.85,
      6.06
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
      "name": "白酒",
      "inflow": 2.37,
      "pct": 1.93
    },
    {
      "name": "银行",
      "inflow": 2.34,
      "pct": 1.47
    },
    {
      "name": "煤炭",
      "inflow": 1.33,
      "pct": 0.41
    },
    {
      "name": "游戏",
      "inflow": 0.21,
      "pct": 0.11
    },
    {
      "name": "食品",
      "inflow": 0.09,
      "pct": 1.29
    },
    {
      "name": "农业",
      "inflow": 0.08,
      "pct": 0.28
    },
    {
      "name": "基建",
      "inflow": -0.01,
      "pct": -0.21
    },
    {
      "name": "计算机",
      "inflow": -0.06,
      "pct": -1.88
    },
    {
      "name": "钢铁",
      "inflow": -0.14,
      "pct": -0.98
    },
    {
      "name": "家电",
      "inflow": -0.15,
      "pct": -0.56
    },
    {
      "name": "新能源",
      "inflow": -0.26,
      "pct": -0.97
    },
    {
      "name": "地产",
      "inflow": -0.28,
      "pct": -1.04
    },
    {
      "name": "新能源车",
      "inflow": -0.36,
      "pct": -0.8
    },
    {
      "name": "传媒",
      "inflow": -0.54,
      "pct": -1.7
    },
    {
      "name": "军工",
      "inflow": -0.54,
      "pct": -1.74
    },
    {
      "name": "有色",
      "inflow": -0.59,
      "pct": -0.38
    },
    {
      "name": "医药",
      "inflow": -0.69,
      "pct": -0.52
    },
    {
      "name": "创新药",
      "inflow": -0.92,
      "pct": -1.25
    },
    {
      "name": "券商",
      "inflow": -1.06,
      "pct": -0.43
    },
    {
      "name": "医疗",
      "inflow": -1.45,
      "pct": -1.15
    }
  ],
  "sectors": [
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.475,
      "changePct": 1.93,
      "change": 0.009,
      "turnover": 7.89
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.899,
      "changePct": 1.47,
      "change": 0.013,
      "turnover": 7.8
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.551,
      "changePct": 1.29,
      "change": 0.007,
      "turnover": 0.29
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.215,
      "changePct": 0.41,
      "change": 0.005,
      "turnover": 4.45
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.719,
      "changePct": 0.28,
      "change": 0.002,
      "turnover": 0.27
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.922,
      "changePct": 0.11,
      "change": 0.001,
      "turnover": 0.69
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.955,
      "changePct": -0.21,
      "change": -0.002,
      "turnover": 0.04
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.322,
      "changePct": -0.38,
      "change": -0.005,
      "turnover": 1.98
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.459,
      "changePct": -0.43,
      "change": -0.002,
      "turnover": 3.53
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.385,
      "changePct": -0.52,
      "change": -0.002,
      "turnover": 2.29
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.419,
      "changePct": -0.56,
      "change": -0.008,
      "turnover": 0.51
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.239,
      "changePct": -0.8,
      "change": -0.01,
      "turnover": 1.21
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.83,
      "changePct": -0.97,
      "change": -0.018,
      "turnover": 0.86
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.008,
      "changePct": -0.98,
      "change": -0.01,
      "turnover": 0.46
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.046,
      "changePct": -1.04,
      "change": -0.011,
      "turnover": 0.95
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.343,
      "changePct": -1.15,
      "change": -0.004,
      "turnover": 4.84
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.789,
      "changePct": -1.25,
      "change": -0.01,
      "turnover": 3.06
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.753,
      "changePct": -1.7,
      "change": -0.013,
      "turnover": 1.79
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.962,
      "changePct": -1.74,
      "change": -0.017,
      "turnover": 1.81
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 0.991,
      "changePct": -1.88,
      "change": -0.019,
      "turnover": 0.21
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.639,
      "changePct": -2.14,
      "change": -0.014,
      "turnover": 1.24
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.408,
      "changePct": -3.23,
      "change": -0.047,
      "turnover": 1.43
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.768,
      "changePct": -3.64,
      "change": -0.029,
      "turnover": 2.25
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.767,
      "changePct": -4.36,
      "change": -0.035,
      "turnover": 11.4
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.831,
      "changePct": -4.37,
      "change": -0.038,
      "turnover": 6.09
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.591,
      "changePct": -4.37,
      "change": -0.027,
      "turnover": 0.39
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.613,
      "changePct": -6.13,
      "change": -0.04,
      "turnover": 10.27
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.393,
      "changePct": -7.09,
      "change": -0.03,
      "turnover": 30.0
    }
  ],
  "etfFlow": [
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.83,
      "changePct": -0.97,
      "amount": 0.86,
      "netFlow": -0.21
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.385,
      "changePct": -0.52,
      "amount": 2.29,
      "netFlow": -0.57
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.459,
      "changePct": -0.43,
      "amount": 3.53,
      "netFlow": -0.88
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.209,
      "changePct": -0.89,
      "amount": 7.89,
      "netFlow": -1.97
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.92,
      "changePct": -0.81,
      "amount": 10.65,
      "netFlow": -2.66
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.767,
      "changePct": -4.36,
      "amount": 11.4,
      "netFlow": -2.85
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.524,
      "changePct": -1.27,
      "amount": 47.03,
      "netFlow": -11.76
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.84,
      "changePct": -0.11,
      "amount": 58.32,
      "netFlow": -14.58
    },
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.353,
      "changePct": -3.91,
      "amount": 94.7,
      "netFlow": -23.67
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.032,
      "changePct": -0.81,
      "amount": 195.59,
      "netFlow": -48.9
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.032,
      "changePct": -0.81,
      "amount": 195.59,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.84,
      "changePct": -0.11,
      "amount": 58.32,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.524,
      "changePct": -1.27,
      "amount": 47.03,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.209,
      "changePct": -0.89,
      "amount": 7.89,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.92,
      "changePct": -0.81,
      "amount": 10.65,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "白酒",
      "turnover": 7.89,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "银行",
      "turnover": 7.8,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "食品",
      "turnover": 0.29,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "煤炭",
      "turnover": 4.45,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "农业",
      "turnover": 0.27,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "游戏",
      "turnover": 0.69,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "基建",
      "turnover": 0.04,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 1.98,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 3.53,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医药",
      "turnover": 2.29,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "家电",
      "turnover": 0.51,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源车",
      "turnover": 1.21,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.86,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.46,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "地产",
      "turnover": 0.95,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 4.84,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 3.06,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "传媒",
      "turnover": 1.79,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 1.81,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.21,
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
      "nav": 4.0599,
      "ret1w": -1.59,
      "ret1m": 1.14,
      "ret3m": 23.77,
      "ret6m": -14.43,
      "ret1y": -20.74,
      "ret2y": 5.1,
      "ret3y": 63.5
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.5797,
      "ret1w": -4.8,
      "ret1m": -3.88,
      "ret3m": 0.03,
      "ret6m": -38.9,
      "ret1y": -50.12,
      "ret2y": -34.57,
      "ret3y": -6.04
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.1778,
      "ret1w": -8.26,
      "ret1m": -6.46,
      "ret3m": 14.05,
      "ret6m": -48.23,
      "ret1y": -54.65,
      "ret2y": -14.05,
      "ret3y": 57.72
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.8082,
      "ret1w": 0.85,
      "ret1m": -1.14,
      "ret3m": 4.95,
      "ret6m": 15.87,
      "ret1y": 23.81,
      "ret2y": 1.01,
      "ret3y": 5.36
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.8111,
      "ret1w": -1.15,
      "ret1m": -0.39,
      "ret3m": 0.2,
      "ret6m": -10.28,
      "ret1y": -26.59,
      "ret2y": -32.61,
      "ret3y": -22.85
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.4782,
      "ret1w": -0.72,
      "ret1m": -1.95,
      "ret3m": 2.19,
      "ret6m": -8.85,
      "ret1y": -14.69,
      "ret2y": -30.2,
      "ret3y": 2.49
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.2677,
      "ret1w": -0.22,
      "ret1m": -0.48,
      "ret3m": 1.42,
      "ret6m": -2.1,
      "ret1y": 0.25,
      "ret2y": -2.37,
      "ret3y": 29.58
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.667,
      "ret1w": -0.71,
      "ret1m": 0.42,
      "ret3m": 11.65,
      "ret6m": -15.89,
      "ret1y": -24.88,
      "ret2y": -8.51,
      "ret3y": 20.62
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1003,
      "ret1w": -1.68,
      "ret1m": -1.26,
      "ret3m": 5.04,
      "ret6m": -19.39,
      "ret1y": -26.84,
      "ret2y": -13.1,
      "ret3y": 4.7
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.459,
      "ret1w": -2.11,
      "ret1m": -1.05,
      "ret3m": 2.67,
      "ret6m": -29.22,
      "ret1y": -39.85,
      "ret2y": 1.95,
      "ret3y": 91.96
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.236,
      "ret1w": 0.98,
      "ret1m": 0.24,
      "ret3m": 8.04,
      "ret6m": 11.96,
      "ret1y": 21.77,
      "ret2y": -0.08,
      "ret3y": -3.96
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.172,
      "ret1w": -1.14,
      "ret1m": 2.6,
      "ret3m": 9.59,
      "ret6m": -11.74,
      "ret1y": -2.38,
      "ret2y": -12.31,
      "ret3y": -0.23
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.2489,
      "ret1w": -5.64,
      "ret1m": -8.3,
      "ret3m": 5.05,
      "ret6m": -29.8,
      "ret1y": -53.06,
      "ret2y": -59.66,
      "ret3y": -39.44
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9392,
      "ret1w": 0.87,
      "ret1m": -0.51,
      "ret3m": 3.25,
      "ret6m": 1.7,
      "ret1y": 4.64,
      "ret2y": -2.68,
      "ret3y": 0.34
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.4045,
      "ret1w": -1.69,
      "ret1m": -1.11,
      "ret3m": 7.62,
      "ret6m": -17.59,
      "ret1y": -24.14,
      "ret2y": -10.75,
      "ret3y": 16.48
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.3512,
      "ret1w": -4.67,
      "ret1m": -5.17,
      "ret3m": 11.25,
      "ret6m": -45.08,
      "ret1y": -60.49,
      "ret2y": -13.11,
      "ret3y": 36.1
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6579,
      "ret1w": 0.77,
      "ret1m": 0.42,
      "ret3m": 6.24,
      "ret6m": 2.07,
      "ret1y": 6.75,
      "ret2y": -0.35,
      "ret3y": 9.45
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.904,
      "ret1w": -1.53,
      "ret1m": 1.46,
      "ret3m": 7.62,
      "ret6m": -14.56,
      "ret1y": 2.49,
      "ret2y": -12.06,
      "ret3y": -13.41
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.5146,
      "ret1w": 1.16,
      "ret1m": -0.53,
      "ret3m": 3.26,
      "ret6m": 10.28,
      "ret1y": 12.64,
      "ret2y": 4.66,
      "ret3y": 16.8
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1772,
      "ret1w": -1.03,
      "ret1m": -0.88,
      "ret3m": 6.04,
      "ret6m": -12.73,
      "ret1y": -11.26,
      "ret2y": -1.06,
      "ret3y": 29.33
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9518,
      "ret1w": -2.53,
      "ret1m": -2.71,
      "ret3m": 6.56,
      "ret6m": -24.66,
      "ret1y": -35.65,
      "ret2y": -19.55,
      "ret3y": 1.12
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0138,
      "ret1w": -2.52,
      "ret1m": -2.7,
      "ret3m": 6.6,
      "ret6m": -24.57,
      "ret1y": -35.52,
      "ret2y": -19.23,
      "ret3y": 1.93
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0286,
      "ret1w": 0.19,
      "ret1m": -0.03,
      "ret3m": -0.09,
      "ret6m": -4.76,
      "ret1y": -8.24,
      "ret2y": -4.64,
      "ret3y": -0.35
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.005,
      "ret1w": 0.19,
      "ret1m": -0.01,
      "ret3m": -0.04,
      "ret6m": -4.61,
      "ret1y": -7.97,
      "ret2y": -4.07,
      "ret3y": 0.85
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7108,
      "ret1w": 0.78,
      "ret1m": -1.52,
      "ret3m": 2.17,
      "ret6m": 0.3,
      "ret1y": -2.42,
      "ret2y": -11.61,
      "ret3y": 0.92
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7299,
      "ret1w": 0.77,
      "ret1m": -1.52,
      "ret3m": 2.21,
      "ret6m": 0.43,
      "ret1y": -2.16,
      "ret2y": -11.16,
      "ret3y": 1.93
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.8962,
      "ret1w": -3.81,
      "ret1m": -3.13,
      "ret3m": 1.83,
      "ret6m": -34.74,
      "ret1y": -46.64,
      "ret2y": -6.85,
      "ret3y": 65.15
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2671,
      "ret1w": -0.95,
      "ret1m": 0.34,
      "ret3m": 6.32,
      "ret6m": -10.57,
      "ret1y": -14.53,
      "ret2y": 3.95,
      "ret3y": 45.63
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6976,
      "ret1w": -0.71,
      "ret1m": 1.2,
      "ret3m": 7.55,
      "ret6m": -4.75,
      "ret1y": -15.79,
      "ret2y": -16.32,
      "ret3y": -0.9
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.8547,
      "ret1w": -1.18,
      "ret1m": 1.4,
      "ret3m": 7.35,
      "ret6m": -11.01,
      "ret1y": -18.86,
      "ret2y": 23.12,
      "ret3y": 80.96
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4336,
      "ret1w": -0.98,
      "ret1m": -2.69,
      "ret3m": -3.64,
      "ret6m": -15.46,
      "ret1y": -31.39,
      "ret2y": -6.47,
      "ret3y": 17.0
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4424,
      "ret1w": -0.98,
      "ret1m": -2.68,
      "ret3m": -3.62,
      "ret6m": -15.39,
      "ret1y": -31.26,
      "ret2y": -6.11,
      "ret3y": 17.94
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2559,
      "ret1w": -0.19,
      "ret1m": -0.53,
      "ret3m": -0.56,
      "ret6m": -1.09,
      "ret1y": -0.95,
      "ret2y": -2.51,
      "ret3y": -1.32
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0739,
      "ret1w": 0.21,
      "ret1m": -1.21,
      "ret3m": 2.18,
      "ret6m": -4.11,
      "ret1y": -2.62,
      "ret2y": -9.18,
      "ret3y": 3.39
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合A",
      "type": "混合型",
      "nav": 1.1716,
      "ret1w": -0.09,
      "ret1m": 0.26,
      "ret3m": 0.77,
      "ret6m": -16.24,
      "ret1y": -31.26,
      "ret2y": -22.0,
      "ret3y": -17.86
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.6643,
      "ret1w": -2.17,
      "ret1m": -1.56,
      "ret3m": 2.28,
      "ret6m": -12.16,
      "ret1y": -11.63,
      "ret2y": -6.58,
      "ret3y": 22.71
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.1,
      "ret1w": -3.89,
      "ret1m": -3.49,
      "ret3m": 5.42,
      "ret6m": -38.83,
      "ret1y": -57.2,
      "ret2y": -12.61,
      "ret3y": 65.48
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.595,
      "ret1w": 0.78,
      "ret1m": -0.81,
      "ret3m": -0.51,
      "ret6m": 6.61,
      "ret1y": 12.32,
      "ret2y": 9.12,
      "ret3y": 7.91
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.4915,
      "ret1w": -3.17,
      "ret1m": -2.54,
      "ret3m": 12.16,
      "ret6m": -20.22,
      "ret1y": -42.75,
      "ret2y": -14.22,
      "ret3y": -17.8
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 8.165,
      "ret1w": -6.62,
      "ret1m": -5.54,
      "ret3m": 3.2,
      "ret6m": -45.95,
      "ret1y": -57.41,
      "ret2y": -0.21,
      "ret3y": 77.19
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0399,
      "ret1w": -0.18,
      "ret1m": -0.2,
      "ret3m": -0.26,
      "ret6m": -2.63,
      "ret1y": -4.63,
      "ret2y": -1.79,
      "ret3y": 0.71
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.0877,
      "ret1w": -0.18,
      "ret1m": -0.2,
      "ret3m": -0.23,
      "ret6m": -2.61,
      "ret1y": -4.55,
      "ret2y": -1.59,
      "ret3y": 1.31
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0679,
      "ret1w": 0.02,
      "ret1m": -0.08,
      "ret3m": 0.08,
      "ret6m": 0.19,
      "ret1y": 0.58,
      "ret2y": 1.44,
      "ret3y": 2.31
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1022,
      "ret1w": 0.01,
      "ret1m": -0.07,
      "ret3m": 0.01,
      "ret6m": 0.21,
      "ret1y": 0.56,
      "ret2y": 1.42,
      "ret3y": 3.48
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1123,
      "ret1w": 0.01,
      "ret1m": -0.07,
      "ret3m": 0.03,
      "ret6m": 0.26,
      "ret1y": 0.66,
      "ret2y": 1.62,
      "ret3y": 3.9
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0801,
      "ret1w": 0.0,
      "ret1m": -0.06,
      "ret3m": 0.18,
      "ret6m": 0.31,
      "ret1y": 0.66,
      "ret2y": 1.48,
      "ret3y": 2.11
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0956,
      "ret1w": 0.0,
      "ret1m": -0.05,
      "ret3m": 0.2,
      "ret6m": 0.38,
      "ret1y": 0.81,
      "ret2y": 1.79,
      "ret3y": 2.76
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 0.9966,
      "ret1w": -0.42,
      "ret1m": -0.51,
      "ret3m": 1.33,
      "ret6m": -7.05,
      "ret1y": -10.74,
      "ret2y": -2.22,
      "ret3y": 2.64
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1476,
      "ret1w": -0.53,
      "ret1m": -0.41,
      "ret3m": 2.51,
      "ret6m": -6.9,
      "ret1y": -10.51,
      "ret2y": -4.77,
      "ret3y": -2.89
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0042,
      "ret1w": -0.41,
      "ret1m": -0.5,
      "ret3m": 1.38,
      "ret6m": -6.95,
      "ret1y": -10.55,
      "ret2y": -1.82,
      "ret3y": 3.49
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.044,
      "ret1w": 0.0,
      "ret1m": -0.1,
      "ret3m": -0.04,
      "ret6m": 0.07,
      "ret1y": 0.47,
      "ret2y": 1.44,
      "ret3y": 3.06
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0898,
      "ret1w": -0.22,
      "ret1m": -0.72,
      "ret3m": 0.87,
      "ret6m": -7.5,
      "ret1y": -9.81,
      "ret2y": -8.25,
      "ret3y": -1.92
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.2012,
      "ret1w": 0.08,
      "ret1m": -0.11,
      "ret3m": 0.16,
      "ret6m": -0.65,
      "ret1y": -2.36,
      "ret2y": 0.38,
      "ret3y": 8.76
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1177,
      "ret1w": -0.25,
      "ret1m": -0.25,
      "ret3m": 0.68,
      "ret6m": -1.97,
      "ret1y": -4.64,
      "ret2y": 0.09,
      "ret3y": 5.78
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1892,
      "ret1w": -0.25,
      "ret1m": -0.24,
      "ret3m": 0.72,
      "ret6m": -1.88,
      "ret1y": -4.45,
      "ret2y": 0.49,
      "ret3y": 6.66
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.839,
      "ret1w": 0.6,
      "ret1m": 9.99,
      "ret3m": 19.42,
      "ret6m": -26.06,
      "ret1y": -36.21,
      "ret2y": 32.02,
      "ret3y": 81.9
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.8581,
      "ret1w": 0.69,
      "ret1m": 4.5,
      "ret3m": 5.66,
      "ret6m": -5.45,
      "ret1y": -2.27,
      "ret2y": 2.57,
      "ret3y": 23.15
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.6033,
      "ret1w": 0.2,
      "ret1m": -0.13,
      "ret3m": 1.67,
      "ret6m": -13.37,
      "ret1y": -25.51,
      "ret2y": -11.69,
      "ret3y": 16.06
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.1968,
      "ret1w": 0.91,
      "ret1m": 9.85,
      "ret3m": 17.6,
      "ret6m": -12.15,
      "ret1y": -8.72,
      "ret2y": 8.28,
      "ret3y": 33.16
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.9225,
      "ret1w": -0.11,
      "ret1m": -0.69,
      "ret3m": -0.23,
      "ret6m": -0.3,
      "ret1y": -2.29,
      "ret2y": -5.27,
      "ret3y": -2.68
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.1546,
      "ret1w": 0.26,
      "ret1m": 5.87,
      "ret3m": 5.41,
      "ret6m": -21.05,
      "ret1y": -29.48,
      "ret2y": 11.8,
      "ret3y": 43.06
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.226,
      "ret1w": 0.64,
      "ret1m": 3.12,
      "ret3m": 4.47,
      "ret6m": -8.27,
      "ret1y": -9.82,
      "ret2y": -4.69,
      "ret3y": 6.48
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.775,
      "ret1w": 1.17,
      "ret1m": 1.71,
      "ret3m": 10.24,
      "ret6m": -21.08,
      "ret1y": -17.99,
      "ret2y": -29.29,
      "ret3y": -12.73
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.1946,
      "ret1w": 1.67,
      "ret1m": 6.14,
      "ret3m": 12.35,
      "ret6m": -25.21,
      "ret1y": -33.41,
      "ret2y": 27.25,
      "ret3y": 87.12
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.3922,
      "ret1w": 0.85,
      "ret1m": 2.94,
      "ret3m": 4.16,
      "ret6m": -12.18,
      "ret1y": -3.55,
      "ret2y": 6.49,
      "ret3y": 46.64
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4903,
      "ret1w": 1.47,
      "ret1m": 2.65,
      "ret3m": 3.96,
      "ret6m": -15.46,
      "ret1y": -15.98,
      "ret2y": 5.02,
      "ret3y": 34.99
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1262,
      "ret1w": 2.03,
      "ret1m": 1.94,
      "ret3m": 3.92,
      "ret6m": -14.53,
      "ret1y": -18.46,
      "ret2y": -2.13,
      "ret3y": 17.93
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.296,
      "ret1w": 0.15,
      "ret1m": 1.57,
      "ret3m": 3.68,
      "ret6m": 3.1,
      "ret1y": -0.08,
      "ret2y": 8.0,
      "ret3y": -2.19
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.729,
      "ret1w": -0.63,
      "ret1m": -1.03,
      "ret3m": 2.07,
      "ret6m": -16.47,
      "ret1y": -15.25,
      "ret2y": -20.43,
      "ret3y": 22.46
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.2475,
      "ret1w": 0.18,
      "ret1m": 6.26,
      "ret3m": 8.77,
      "ret6m": -19.3,
      "ret1y": -29.24,
      "ret2y": 13.05,
      "ret3y": 32.19
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0165,
      "ret1w": 0.05,
      "ret1m": -0.04,
      "ret3m": 0.29,
      "ret6m": 0.71,
      "ret1y": 1.24,
      "ret2y": 2.7,
      "ret3y": 3.17
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0042,
      "ret1w": 0.05,
      "ret1m": -0.04,
      "ret3m": 0.29,
      "ret6m": 0.74,
      "ret1y": 1.25,
      "ret2y": 2.77,
      "ret3y": 3.34
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.184,
      "ret1w": -1.33,
      "ret1m": -1.25,
      "ret3m": 0.94,
      "ret6m": -15.91,
      "ret1y": -26.69,
      "ret2y": -16.38,
      "ret3y": -3.03
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.182,
      "ret1w": -1.93,
      "ret1m": -1.4,
      "ret3m": 2.78,
      "ret6m": -22.62,
      "ret1y": -32.55,
      "ret2y": -18.95,
      "ret3y": 2.49
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3884,
      "ret1w": 0.11,
      "ret1m": 0.68,
      "ret3m": 4.15,
      "ret6m": -15.48,
      "ret1y": -23.31,
      "ret2y": -11.82,
      "ret3y": 34.14
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数C",
      "type": "指数型",
      "nav": 1.8083,
      "ret1w": -0.82,
      "ret1m": -0.68,
      "ret3m": 1.02,
      "ret6m": -15.36,
      "ret1y": -21.81,
      "ret2y": -8.64,
      "ret3y": 6.49
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数A",
      "type": "指数型",
      "nav": 1.8623,
      "ret1w": -0.82,
      "ret1m": -0.68,
      "ret3m": 1.05,
      "ret6m": -15.28,
      "ret1y": -21.65,
      "ret2y": -8.27,
      "ret3y": 7.35
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.6912,
      "ret1w": -1.27,
      "ret1m": -1.04,
      "ret3m": 7.59,
      "ret6m": -16.29,
      "ret1y": -25.59,
      "ret2y": -9.45,
      "ret3y": 10.84
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5614,
      "ret1w": -0.74,
      "ret1m": -0.76,
      "ret3m": 0.06,
      "ret6m": -12.13,
      "ret1y": -20.07,
      "ret2y": -12.31,
      "ret3y": 3.47
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4391,
      "ret1w": -1.2,
      "ret1m": -1.17,
      "ret3m": 5.95,
      "ret6m": -9.0,
      "ret1y": -13.4,
      "ret2y": -3.94,
      "ret3y": 19.55
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4298,
      "ret1w": -2.85,
      "ret1m": -2.37,
      "ret3m": 0.53,
      "ret6m": -27.19,
      "ret1y": -40.35,
      "ret2y": -20.44,
      "ret3y": 3.85
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.985,
      "ret1w": 0.09,
      "ret1m": 0.1,
      "ret3m": -1.02,
      "ret6m": -5.95,
      "ret1y": -5.47,
      "ret2y": -9.83,
      "ret3y": 5.34
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4361,
      "ret1w": 0.6,
      "ret1m": -0.94,
      "ret3m": 1.59,
      "ret6m": -4.11,
      "ret1y": -0.99,
      "ret2y": 0.88,
      "ret3y": 28.38
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.2521,
      "ret1w": 0.4,
      "ret1m": 7.16,
      "ret3m": 10.53,
      "ret6m": -8.15,
      "ret1y": -8.64,
      "ret2y": 4.13,
      "ret3y": 18.86
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.1246,
      "ret1w": -2.1,
      "ret1m": -1.79,
      "ret3m": 0.45,
      "ret6m": -22.33,
      "ret1y": -33.93,
      "ret2y": -20.27,
      "ret3y": 1.01
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9445,
      "ret1w": -0.39,
      "ret1m": 0.03,
      "ret3m": 1.8,
      "ret6m": -20.37,
      "ret1y": -31.17,
      "ret2y": -13.81,
      "ret3y": 7.24
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9482,
      "ret1w": -0.39,
      "ret1m": 0.04,
      "ret3m": 1.84,
      "ret6m": -20.21,
      "ret1y": -30.93,
      "ret2y": -13.71,
      "ret3y": 6.96
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2124,
      "ret1w": 0.39,
      "ret1m": 0.46,
      "ret3m": 3.69,
      "ret6m": -14.02,
      "ret1y": -24.83,
      "ret2y": -11.34,
      "ret3y": 6.29
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2416,
      "ret1w": 0.39,
      "ret1m": 0.46,
      "ret3m": 3.72,
      "ret6m": -13.94,
      "ret1y": -24.68,
      "ret2y": -10.99,
      "ret3y": 7.15
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.7258,
      "ret1w": 0.7,
      "ret1m": 1.54,
      "ret3m": 10.88,
      "ret6m": -15.18,
      "ret1y": -32.53,
      "ret2y": -8.44,
      "ret3y": 19.66
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1511,
      "ret1w": -0.02,
      "ret1m": -0.28,
      "ret3m": 0.03,
      "ret6m": -1.18,
      "ret1y": -1.64,
      "ret2y": 0.19,
      "ret3y": 3.27
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1718,
      "ret1w": -0.02,
      "ret1m": -0.27,
      "ret3m": 0.06,
      "ret6m": -1.11,
      "ret1y": -1.49,
      "ret2y": 0.5,
      "ret3y": 3.9
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.089,
      "ret1w": 0.02,
      "ret1m": -0.07,
      "ret3m": 0.11,
      "ret6m": 0.27,
      "ret1y": 0.74,
      "ret2y": 1.76,
      "ret3y": 2.91
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4103,
      "ret1w": 0.04,
      "ret1m": -0.13,
      "ret3m": 0.0,
      "ret6m": 0.05,
      "ret1y": 0.17,
      "ret2y": 0.46,
      "ret3y": 2.77
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4643,
      "ret1w": 0.03,
      "ret1m": -0.12,
      "ret3m": 0.03,
      "ret6m": 0.14,
      "ret1y": 0.37,
      "ret2y": 0.85,
      "ret3y": 3.59
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.7802,
      "ret1w": -1.8,
      "ret1m": -2.59,
      "ret3m": 1.21,
      "ret6m": -16.61,
      "ret1y": -20.01,
      "ret2y": 1.21,
      "ret3y": 23.22
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9422,
      "ret1w": -2.11,
      "ret1m": -2.94,
      "ret3m": 3.72,
      "ret6m": -23.27,
      "ret1y": -26.47,
      "ret2y": -18.03,
      "ret3y": -1.65
    }
  ],
  "fundHistories": {
    "671030": [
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
      }
    ],
    "580008": [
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
      }
    ],
    "540010": [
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
      }
    ],
    "540009": [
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
      }
    ],
    "540008": [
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
      }
    ],
    "540007": [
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
      }
    ],
    "540006": [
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
      }
    ],
    "519975": [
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
      }
    ],
    "519965": [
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
      }
    ],
    "519935": [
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
      }
    ],
    "519714": [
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
      }
    ],
    "519673": [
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
      }
    ],
    "519606": [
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
      }
    ],
    "519193": [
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
      }
    ],
    "501219": [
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
      }
    ],
    "501201": [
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
      }
    ],
    "450009": [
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
      }
    ],
    "399011": [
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
      }
    ],
    "376510": [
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
      }
    ],
    "360001": [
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
      }
    ],
    "970185": [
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
      }
    ],
    "970184": [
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
      }
    ],
    "970121": [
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
      }
    ],
    "970119": [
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
      }
    ],
    "970069": [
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
      }
    ],
    "970067": [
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
      }
    ],
    "959991": [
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
      }
    ],
    "952099": [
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
      }
    ],
    "952035": [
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
      }
    ],
    "952004": [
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
      }
    ],
    "881007": [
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
      }
    ],
    "880007": [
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
      }
    ],
    "770001": [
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
      }
    ],
    "762001": [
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
      }
    ],
    "750005": [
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
      }
    ],
    "750001": [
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
      }
    ],
    "740001": [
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
      }
    ],
    "730002": [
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
      }
    ],
    "730001": [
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
      }
    ],
    "720001": [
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
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": -0.06,
      "nav": 4.0599,
      "price": 4.0599,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.19,
      "nav": 2.5797,
      "price": 2.5797,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": 0.32,
      "nav": 3.1778,
      "price": 3.1778,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": 0.06,
      "nav": 0.8082,
      "price": 0.8082,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": 0.02,
      "nav": 1.8111,
      "price": 1.8111,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": 0.1,
      "nav": 2.4782,
      "price": 2.4782,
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
      "discount": -0.02,
      "nav": 1.667,
      "price": 1.667,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": 0.06,
      "nav": 1.1003,
      "price": 1.1003,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": 0.05,
      "nav": 2.459,
      "price": 2.459,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.01,
      "nav": 1.236,
      "price": 1.236,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": -0.13,
      "nav": 2.172,
      "price": 2.172,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": 0.42,
      "nav": 1.2489,
      "price": 1.2489,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": 0.03,
      "nav": 1.9392,
      "price": 1.9392,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": 0.06,
      "nav": 1.4045,
      "price": 1.4045,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": 0.26,
      "nav": 1.3512,
      "price": 1.3512,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.02,
      "nav": 2.6579,
      "price": 2.6579,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 0.904,
      "price": 0.904,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": 0.03,
      "nav": 2.5146,
      "price": 2.5146,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": 0.04,
      "nav": 1.1772,
      "price": 1.1772,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 1.71,
      "sharpe": -3.38,
      "calmar": -3.38
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 5.82,
      "sharpe": -5.64,
      "calmar": -5.64
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 9.69,
      "sharpe": -4.77,
      "calmar": -4.77
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 1.71,
      "sharpe": 3.88,
      "calmar": 3.88
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 0.58,
      "sharpe": -4.93,
      "calmar": -4.93
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 2.92,
      "sharpe": -2.11,
      "calmar": -2.11
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.72,
      "sharpe": 0.05,
      "calmar": 0.05
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.63,
      "sharpe": -4.59,
      "calmar": -4.59
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 1.89,
      "sharpe": -4.29,
      "calmar": -4.29
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 1.58,
      "sharpe": -6.59,
      "calmar": -6.59
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 0.36,
      "sharpe": 4.15,
      "calmar": 4.15
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 3.9,
      "sharpe": -0.31,
      "calmar": -0.31
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 12.45,
      "sharpe": -3.99,
      "calmar": -3.99
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 0.77,
      "sharpe": 0.84,
      "calmar": 0.84
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 1.67,
      "sharpe": -3.95,
      "calmar": -3.95
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 7.75,
      "sharpe": -5.95,
      "calmar": -5.95
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.63,
      "sharpe": 1.25,
      "calmar": 1.25
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 2.19,
      "sharpe": 0.39,
      "calmar": 0.39
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 0.8,
      "sharpe": 2.29,
      "calmar": 2.29
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 1.32,
      "sharpe": -1.91,
      "calmar": -1.91
    }
  ],
  "news": [
    {
      "title": "记者12月22日从国家发展改革委了解到，八部门近日联合印发《关于完善民营企业参与国家重大项目建设长效机制的实施方案》（以下简称《实施方案》），聚焦民营企业参与重大项目建设中的突出问题，围绕“投资能进入、运营可持续、权益有保障”，明确参与重点、健全参与机制、强化权益保障。近年来，国家发展改革委等部门积极扩大市场准入，推动民营企业参与了核电、水电、水利等领域一批国家重大项目建设。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:34",
      "impact": "neutral"
    },
    {
      "title": "近日召开的中央经济工作会议首次在财政政策、货币政策后单独强调就业优先政策，在总体要求中先后强调就业优先战略和稳就业，并在工作部署中对就业工作提出具体要求。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:33",
      "impact": "neutral"
    },
    {
      "title": "记者从12月22日召开的山东省委经济工作会议上获悉，“十五五”开局之年，面对复杂严峻的国际形势和艰巨繁重的改革发展稳定任务，山东坚定扛牢“走在前、挑大梁”使命担当，全省经济运行总体平稳，向新向优态势明显，改革开放不断深化，绿色转型成效突出，民生福祉持续增进。2022年8月，国务院印发《关于支持山东深化新旧动能转换推动绿色低碳高质量发展的意见》，部署建设绿色低碳高质量发展先行区。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:33",
      "impact": "neutral"
    },
    {
      "title": "“60多斤土豆片卖了900多元，70多斤红饭豆卖了500多元，加上销售茶青所得，今年有了几千元收入。”在贵州省铜仁市石阡县坪山仡佬族侗族乡大坪村，77岁的村民王守云给记者算起了自家的收入账。王守云说，过去，自家吃不完的农产品不容易找到销路，有时只能拿去喂猪。如今，直播团队进村，零零散散的山货也能换成现金。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:33",
      "impact": "neutral"
    },
    {
      "title": "中央经济工作会议提出，引导高载能产业向新能源富集地区有序转移，深入打好蓝天、碧水、净土保卫战，加强固体废物和新污染物综合治理。这为能源、环保行业高质量发展划定清晰方向。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:33",
      "impact": "neutral"
    },
    {
      "title": "国家医保局12月22日发布通知，对CAR-T细胞治疗相关医疗服务提出收费规范，相关价格项目同步纳入医保支付范围。曾经一针上百万元的“抗癌针”，有望惠及更多患者。“CAR-T细胞治疗不是一支现成的针剂，而是一种需要定制的药物。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:33",
      "impact": "neutral"
    },
    {
      "title": "作为川东产粮区，开江县立足丘陵禀赋，以全域土地综合整治为抓手，落实耕地数量、质量、生态“三位一体”保护，唤醒沉睡土地资源。开江素有“川东粮仓”之称，但地块细碎、耕地地力不均，闲置宅基地和低效用地长期“沉睡”，制约规模农业与产业落地。当地严守“三区三线”，坚持因地制宜、尊重民意，不搞“一刀切”。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:32",
      "impact": "neutral"
    },
    {
      "title": "信息时报讯（记者何小敏）广东省统计局12月22日发布数据显示，1～11月份，广东扎实推进高质量发展，全省经济运行总体平稳，生产供给较快增长，市场需求保持稳定，物价温和上涨，新动能快速成长，发展质效稳步提升。工业生产稳定增长新质生产力发展壮大1～11月份，全省规模以上工业增加值同比增长6.1%。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:29",
      "impact": "neutral"
    },
    {
      "title": "冬日的延安，延河上浮着一层薄雾。12月7日中午，宝塔区南市街道高家原则村，村民曹芝清把晒了一上午的被褥抱回屋。院门外，新硬化的水泥路顺着沟道往上走，快递车停在巷口，喇叭响了两声。曹芝清说：“过去我们挑水上山、出门爬坡、雨天蹚泥。现在门前的路好了，快递送到家门口，日子踏实多了。”一条沟道的变迁，是延安城乡面貌不断更新、居民生活水平不断提升的一个切面。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:14",
      "impact": "neutral"
    },
    {
      "title": "国家发改委等八部门近日联合印发《关于完善民营企业参与国家重大项目建设长效机制的实施方案》，鼓励民营企业参与国家重大项目建设。新政策着力拓展民营企业投资空间，不仅鼓励民营企业参与“沙戈荒”等新能源基地、跨省跨区直流输电通道、油气管道等国家重大项目和“六张网”等领域项目，也支持民营企业参与新兴产业和未来产业重大项目。图为内蒙古“沙戈荒”大型新能源基地外送通道正在建设中。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:06",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 44,
    "label": "中性",
    "upDownRatio": "1,432/2,284",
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
