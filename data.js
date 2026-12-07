// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-07 23:44:13
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-07 23:44 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-07",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3600.62,
      "change": -18.07,
      "changePct": "-0.50%",
      "high": 3622.4,
      "low": 3578.0,
      "volume": 455226318.0,
      "amount": 733220670000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10599.24,
      "change": -101.82,
      "changePct": "-0.95%",
      "high": 10741.21,
      "low": 10517.69,
      "volume": 579843106.0,
      "amount": 841098560000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2301.07,
      "change": -53.02,
      "changePct": "-2.25%",
      "high": 2358.12,
      "low": 2275.26,
      "volume": 161934544.0,
      "amount": 382000360000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1328.37,
      "change": -32.71,
      "changePct": "-2.40%",
      "high": 1376.64,
      "low": 1322.65,
      "volume": 9471572.0,
      "amount": 102107570000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3994.11,
      "change": -11.68,
      "changePct": "-0.29%",
      "high": 4007.48,
      "low": 3968.62,
      "volume": 176212158.0,
      "amount": 426995040000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6354.94,
      "change": -60.1,
      "changePct": "-0.94%",
      "high": 6472.97,
      "low": 6313.0,
      "volume": 148726092.0,
      "amount": 304500250000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "2.79万亿",
      "label": "成交额",
      "rawAmount": 2789922450000.0,
      "change": ""
    },
    "upDown": {
      "val": "2,022/1,988",
      "label": "涨/跌家数",
      "rawUp": 2022,
      "rawDown": 1988,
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
    "totalInflow": 11.21,
    "totalOutflow": 0,
    "netFlow": 11.21,
    "netFlowTrend": [
      2.24,
      4.48,
      6.73,
      8.97,
      11.21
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
      "inflow": 4.11,
      "pct": 4.14
    },
    {
      "name": "医药",
      "inflow": 1.38,
      "pct": 1.3
    },
    {
      "name": "煤炭",
      "inflow": 1.21,
      "pct": 1.69
    },
    {
      "name": "有色",
      "inflow": 1.09,
      "pct": 0.23
    },
    {
      "name": "医疗",
      "inflow": 1.06,
      "pct": 1.52
    },
    {
      "name": "创新药",
      "inflow": 1.03,
      "pct": 0.51
    },
    {
      "name": "地产",
      "inflow": 0.79,
      "pct": 0.67
    },
    {
      "name": "食品",
      "inflow": 0.19,
      "pct": 3.57
    },
    {
      "name": "家电",
      "inflow": 0.18,
      "pct": 1.0
    },
    {
      "name": "游戏",
      "inflow": 0.17,
      "pct": 0.23
    },
    {
      "name": "农业",
      "inflow": 0.13,
      "pct": 1.57
    },
    {
      "name": "基建",
      "inflow": 0.01,
      "pct": 0.65
    },
    {
      "name": "钢铁",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "计算机",
      "inflow": -0.05,
      "pct": -0.6
    },
    {
      "name": "新能源",
      "inflow": -0.23,
      "pct": -0.93
    },
    {
      "name": "新能源车",
      "inflow": -0.29,
      "pct": -0.67
    },
    {
      "name": "光伏",
      "inflow": -0.41,
      "pct": -1.08
    },
    {
      "name": "传媒",
      "inflow": -0.67,
      "pct": -0.14
    },
    {
      "name": "券商",
      "inflow": -1.82,
      "pct": -0.43
    },
    {
      "name": "银行",
      "inflow": -2.52,
      "pct": -0.33
    }
  ],
  "sectors": [
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.478,
      "changePct": 4.14,
      "change": 0.019,
      "turnover": 13.69
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.551,
      "changePct": 3.57,
      "change": 0.019,
      "turnover": 0.62
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.141,
      "changePct": 1.69,
      "change": 0.019,
      "turnover": 4.02
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.71,
      "changePct": 1.57,
      "change": 0.011,
      "turnover": 0.43
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.333,
      "changePct": 1.52,
      "change": 0.005,
      "turnover": 3.52
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.389,
      "changePct": 1.3,
      "change": 0.005,
      "turnover": 4.6
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.416,
      "changePct": 1.0,
      "change": 0.014,
      "turnover": 0.6
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.052,
      "changePct": 0.67,
      "change": 0.007,
      "turnover": 2.65
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.929,
      "changePct": 0.65,
      "change": 0.006,
      "turnover": 0.04
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.789,
      "changePct": 0.51,
      "change": 0.004,
      "turnover": 3.43
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.289,
      "changePct": 0.23,
      "change": 0.003,
      "turnover": 3.64
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.885,
      "changePct": 0.23,
      "change": 0.002,
      "turnover": 0.56
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 0.989,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 0.39
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.734,
      "changePct": -0.14,
      "change": -0.001,
      "turnover": 2.22
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.907,
      "changePct": -0.33,
      "change": -0.003,
      "turnover": 8.39
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.459,
      "changePct": -0.43,
      "change": -0.002,
      "turnover": 6.07
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 0.999,
      "changePct": -0.6,
      "change": -0.006,
      "turnover": 0.18
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.192,
      "changePct": -0.67,
      "change": -0.008,
      "turnover": 0.98
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.805,
      "changePct": -0.93,
      "change": -0.017,
      "turnover": 0.76
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.639,
      "changePct": -1.08,
      "change": -0.007,
      "turnover": 1.36
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.417,
      "changePct": -1.12,
      "change": -0.016,
      "turnover": 1.94
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.771,
      "changePct": -1.78,
      "change": -0.014,
      "turnover": 1.4
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.799,
      "changePct": -2.68,
      "change": -0.022,
      "turnover": 10.74
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.939,
      "changePct": -3.2,
      "change": -0.031,
      "turnover": 3.26
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.872,
      "changePct": -3.33,
      "change": -0.03,
      "turnover": 5.39
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.614,
      "changePct": -3.46,
      "change": -0.022,
      "turnover": 0.58
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.401,
      "changePct": -4.98,
      "change": -0.021,
      "turnover": 26.65
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.623,
      "changePct": -5.32,
      "change": -0.035,
      "turnover": 6.72
    }
  ],
  "etfFlow": [
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.389,
      "changePct": 1.3,
      "amount": 4.6,
      "netFlow": 1.15
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.805,
      "changePct": -0.93,
      "amount": 0.76,
      "netFlow": -0.19
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.949,
      "changePct": -0.63,
      "amount": 5.33,
      "netFlow": -1.33
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.459,
      "changePct": -0.43,
      "amount": 6.07,
      "netFlow": -1.52
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.243,
      "changePct": -0.4,
      "amount": 7.71,
      "netFlow": -1.93
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.799,
      "changePct": -2.68,
      "amount": 10.74,
      "netFlow": -2.68
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.884,
      "changePct": -0.24,
      "amount": 18.78,
      "netFlow": -4.69
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.383,
      "changePct": -0.96,
      "amount": 40.96,
      "netFlow": -10.24
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.063,
      "changePct": -0.42,
      "amount": 97.16,
      "netFlow": -24.29
    },
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.401,
      "changePct": -2.84,
      "amount": 105.58,
      "netFlow": -26.4
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.063,
      "changePct": -0.42,
      "amount": 97.16,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.884,
      "changePct": -0.24,
      "amount": 18.78,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.383,
      "changePct": -0.96,
      "amount": 40.96,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.243,
      "changePct": -0.4,
      "amount": 7.71,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.949,
      "changePct": -0.63,
      "amount": 5.33,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "白酒",
      "turnover": 13.69,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "食品",
      "turnover": 0.62,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "煤炭",
      "turnover": 4.02,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "农业",
      "turnover": 0.43,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 3.52,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医药",
      "turnover": 4.6,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "家电",
      "turnover": 0.6,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "地产",
      "turnover": 2.65,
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
      "name": "创新药",
      "turnover": 3.43,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 3.64,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "游戏",
      "turnover": 0.56,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.39,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "传媒",
      "turnover": 2.22,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "银行",
      "turnover": 8.39,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 6.07,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.18,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源车",
      "turnover": 0.98,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.76,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "光伏",
      "turnover": 1.36,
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
      "nav": 3.7323,
      "ret1w": -3.56,
      "ret1m": -7.37,
      "ret3m": -4.55,
      "ret6m": -19.96,
      "ret1y": -24.99,
      "ret2y": -3.71,
      "ret3y": 56.37
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.6621,
      "ret1w": -3.15,
      "ret1m": -10.65,
      "ret3m": -1.82,
      "ret6m": -36.78,
      "ret1y": -45.9,
      "ret2y": -31.58,
      "ret3y": -2.63
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.2982,
      "ret1w": -5.54,
      "ret1m": -12.36,
      "ret3m": 6.22,
      "ret6m": -44.75,
      "ret1y": -45.04,
      "ret2y": -3.43,
      "ret3y": 67.4
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.8033,
      "ret1w": 3.17,
      "ret1m": 5.49,
      "ret3m": 3.62,
      "ret6m": 11.74,
      "ret1y": 19.41,
      "ret2y": 1.61,
      "ret3y": 8.09
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.7475,
      "ret1w": -0.56,
      "ret1m": -5.36,
      "ret3m": -17.15,
      "ret6m": -15.33,
      "ret1y": -27.52,
      "ret2y": -34.12,
      "ret3y": -30.75
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.3776,
      "ret1w": -0.12,
      "ret1m": -3.04,
      "ret3m": -12.1,
      "ret6m": -11.95,
      "ret1y": -19.49,
      "ret2y": -31.68,
      "ret3y": -5.44
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.1825,
      "ret1w": 0.72,
      "ret1m": -3.29,
      "ret3m": -5.21,
      "ret6m": -5.81,
      "ret1y": -3.99,
      "ret2y": -4.06,
      "ret3y": 24.83
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.579,
      "ret1w": -1.25,
      "ret1m": -4.13,
      "ret3m": -5.51,
      "ret6m": -17.33,
      "ret1y": -21.25,
      "ret2y": -12.47,
      "ret3y": 17.49
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.0938,
      "ret1w": -1.16,
      "ret1m": -4.57,
      "ret3m": -3.04,
      "ret6m": -18.54,
      "ret1y": -21.08,
      "ret2y": -12.34,
      "ret3y": 3.98
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.441,
      "ret1w": -1.97,
      "ret1m": -6.4,
      "ret3m": -4.54,
      "ret6m": -28.14,
      "ret1y": -29.27,
      "ret2y": 10.3,
      "ret3y": 92.66
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.222,
      "ret1w": 3.12,
      "ret1m": 5.25,
      "ret3m": 4.0,
      "ret6m": 7.95,
      "ret1y": 15.61,
      "ret2y": -1.13,
      "ret3y": -3.63
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.042,
      "ret1w": 0.69,
      "ret1m": -2.72,
      "ret3m": -10.6,
      "ret6m": -13.88,
      "ret1y": -10.91,
      "ret2y": -18.61,
      "ret3y": -7.14
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.3167,
      "ret1w": -2.15,
      "ret1m": -6.5,
      "ret3m": 8.74,
      "ret6m": -22.67,
      "ret1y": -49.81,
      "ret2y": -53.84,
      "ret3y": -31.78
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9337,
      "ret1w": 2.07,
      "ret1m": 3.05,
      "ret3m": -1.11,
      "ret6m": -1.25,
      "ret1y": 6.0,
      "ret2y": -0.75,
      "ret3y": -0.91
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.3785,
      "ret1w": -1.28,
      "ret1m": -3.13,
      "ret3m": -2.55,
      "ret6m": -17.04,
      "ret1y": -20.73,
      "ret2y": -11.53,
      "ret3y": 13.64
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.393,
      "ret1w": -4.39,
      "ret1m": -8.65,
      "ret3m": -0.77,
      "ret6m": -41.96,
      "ret1y": -51.35,
      "ret2y": -0.13,
      "ret3y": 35.72
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.5907,
      "ret1w": 1.18,
      "ret1m": 0.08,
      "ret3m": -0.2,
      "ret6m": 0.54,
      "ret1y": 0.12,
      "ret2y": -3.18,
      "ret3y": 3.45
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.901,
      "ret1w": -0.44,
      "ret1m": -3.01,
      "ret3m": -4.86,
      "ret6m": -11.41,
      "ret1y": 4.4,
      "ret2y": -14.03,
      "ret3y": -18.76
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.4996,
      "ret1w": 2.17,
      "ret1m": 3.78,
      "ret3m": 3.17,
      "ret6m": 6.57,
      "ret1y": 8.82,
      "ret2y": 3.92,
      "ret3y": 14.42
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1603,
      "ret1w": -1.35,
      "ret1m": -3.32,
      "ret3m": -2.79,
      "ret6m": -12.58,
      "ret1y": -9.0,
      "ret2y": -1.61,
      "ret3y": 27.55
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9561,
      "ret1w": -1.46,
      "ret1m": -4.21,
      "ret3m": -0.92,
      "ret6m": -24.26,
      "ret1y": -29.62,
      "ret2y": -17.24,
      "ret3y": 2.21
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0181,
      "ret1w": -1.46,
      "ret1m": -4.21,
      "ret3m": -0.89,
      "ret6m": -24.19,
      "ret1y": -29.48,
      "ret2y": -16.92,
      "ret3y": 3.03
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0272,
      "ret1w": 0.24,
      "ret1m": -0.18,
      "ret3m": -2.17,
      "ret6m": -5.54,
      "ret1y": -7.29,
      "ret2y": -5.18,
      "ret3y": 0.19
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0034,
      "ret1w": 0.25,
      "ret1m": -0.17,
      "ret3m": -2.13,
      "ret6m": -5.4,
      "ret1y": -7.01,
      "ret2y": -4.6,
      "ret3y": 1.4
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7123,
      "ret1w": 2.0,
      "ret1m": 3.19,
      "ret3m": -1.08,
      "ret6m": -1.51,
      "ret1y": -3.27,
      "ret2y": -12.07,
      "ret3y": 1.86
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7313,
      "ret1w": 2.01,
      "ret1m": 3.19,
      "ret3m": -1.04,
      "ret6m": -1.38,
      "ret1y": -3.02,
      "ret2y": -11.63,
      "ret3y": 2.88
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.9378,
      "ret1w": -2.76,
      "ret1m": -8.62,
      "ret3m": 0.21,
      "ret6m": -32.41,
      "ret1y": -37.5,
      "ret2y": 0.12,
      "ret3y": 68.71
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2201,
      "ret1w": -0.25,
      "ret1m": -3.63,
      "ret3m": -6.59,
      "ret6m": -11.34,
      "ret1y": -11.7,
      "ret2y": 3.96,
      "ret3y": 42.65
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6726,
      "ret1w": -0.55,
      "ret1m": -4.7,
      "ret3m": -7.29,
      "ret6m": -8.68,
      "ret1y": -18.36,
      "ret2y": -18.05,
      "ret3y": -5.92
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.7414,
      "ret1w": -0.91,
      "ret1m": -5.27,
      "ret3m": -6.32,
      "ret6m": -9.97,
      "ret1y": -12.32,
      "ret2y": 22.37,
      "ret3y": 80.37
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4481,
      "ret1w": -0.29,
      "ret1m": -3.01,
      "ret3m": -1.78,
      "ret6m": -12.05,
      "ret1y": -17.25,
      "ret2y": -3.01,
      "ret3y": 20.1
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4571,
      "ret1w": -0.31,
      "ret1m": -3.01,
      "ret3m": -1.76,
      "ret6m": -11.98,
      "ret1y": -17.09,
      "ret2y": -2.64,
      "ret3y": 21.05
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2562,
      "ret1w": 0.24,
      "ret1m": -0.97,
      "ret3m": -0.04,
      "ret6m": -2.05,
      "ret1y": -2.2,
      "ret2y": -2.5,
      "ret3y": -0.44
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0642,
      "ret1w": 1.33,
      "ret1m": 1.07,
      "ret3m": -1.21,
      "ret6m": -5.35,
      "ret1y": -0.79,
      "ret2y": -10.04,
      "ret3y": 1.12
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合发起A",
      "type": "混合型",
      "nav": 1.1593,
      "ret1w": 0.47,
      "ret1m": -1.85,
      "ret3m": -0.39,
      "ret6m": -16.75,
      "ret1y": -26.99,
      "ret2y": -23.28,
      "ret3y": -18.88
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.6828,
      "ret1w": -1.27,
      "ret1m": -5.2,
      "ret3m": -0.36,
      "ret6m": -11.63,
      "ret1y": -12.95,
      "ret2y": -5.1,
      "ret3y": 22.74
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.158,
      "ret1w": -2.97,
      "ret1m": -8.6,
      "ret3m": 3.55,
      "ret6m": -35.96,
      "ret1y": -47.86,
      "ret2y": -2.13,
      "ret3y": 72.36
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.5942,
      "ret1w": 0.64,
      "ret1m": 1.13,
      "ret3m": 1.93,
      "ret6m": 5.91,
      "ret1y": 9.34,
      "ret2y": 7.0,
      "ret3y": 6.07
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.4781,
      "ret1w": -4.34,
      "ret1m": -10.2,
      "ret3m": -13.76,
      "ret6m": -24.87,
      "ret1y": -38.36,
      "ret2y": -14.2,
      "ret3y": -21.39
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 8.619,
      "ret1w": -4.49,
      "ret1m": -10.38,
      "ret3m": 0.81,
      "ret6m": -40.64,
      "ret1y": -42.36,
      "ret2y": 14.89,
      "ret3y": 99.38
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0427,
      "ret1w": -0.1,
      "ret1m": -0.42,
      "ret3m": -0.76,
      "ret6m": -2.25,
      "ret1y": -3.3,
      "ret2y": -1.44,
      "ret3y": 1.13
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.0905,
      "ret1w": -0.1,
      "ret1m": -0.41,
      "ret3m": -0.75,
      "ret6m": -2.22,
      "ret1y": -3.21,
      "ret2y": -1.23,
      "ret3y": 1.74
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0679,
      "ret1w": 0.03,
      "ret1m": 0.12,
      "ret3m": -0.01,
      "ret6m": 0.32,
      "ret1y": 0.57,
      "ret2y": 1.54,
      "ret3y": 2.52
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1025,
      "ret1w": 0.02,
      "ret1m": 0.1,
      "ret3m": -0.02,
      "ret6m": 0.31,
      "ret1y": 0.57,
      "ret2y": 1.53,
      "ret3y": 3.63
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1125,
      "ret1w": 0.02,
      "ret1m": 0.1,
      "ret3m": 0.0,
      "ret6m": 0.36,
      "ret1y": 0.68,
      "ret2y": 1.73,
      "ret3y": 4.06
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0794,
      "ret1w": 0.03,
      "ret1m": 0.11,
      "ret3m": 0.06,
      "ret6m": 0.3,
      "ret1y": 0.6,
      "ret2y": 1.52,
      "ret3y": 2.45
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0947,
      "ret1w": 0.03,
      "ret1m": 0.12,
      "ret3m": 0.09,
      "ret6m": 0.37,
      "ret1y": 0.75,
      "ret2y": 1.83,
      "ret3y": 3.09
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 0.9966,
      "ret1w": -0.16,
      "ret1m": -1.04,
      "ret3m": -1.23,
      "ret6m": -6.59,
      "ret1y": -8.29,
      "ret2y": -1.43,
      "ret3y": 3.1
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1404,
      "ret1w": -0.46,
      "ret1m": -1.58,
      "ret3m": -1.69,
      "ret6m": -6.71,
      "ret1y": -8.8,
      "ret2y": -5.03,
      "ret3y": -2.48
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0039,
      "ret1w": -0.16,
      "ret1m": -1.04,
      "ret3m": -1.2,
      "ret6m": -6.5,
      "ret1y": -8.11,
      "ret2y": -1.04,
      "ret3y": 3.93
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0442,
      "ret1w": 0.02,
      "ret1m": 0.06,
      "ret3m": -0.14,
      "ret6m": 0.18,
      "ret1y": 0.51,
      "ret2y": 1.55,
      "ret3y": 3.23
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0914,
      "ret1w": -0.3,
      "ret1m": -1.25,
      "ret3m": -0.69,
      "ret6m": -6.77,
      "ret1y": -9.64,
      "ret2y": -7.44,
      "ret3y": -1.39
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.1997,
      "ret1w": 0.18,
      "ret1m": 0.02,
      "ret3m": -0.65,
      "ret6m": -1.3,
      "ret1y": -1.92,
      "ret2y": 0.74,
      "ret3y": 8.94
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1163,
      "ret1w": -0.05,
      "ret1m": -0.37,
      "ret3m": -0.36,
      "ret6m": -1.79,
      "ret1y": -2.76,
      "ret2y": 0.54,
      "ret3y": 6.29
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1875,
      "ret1w": -0.06,
      "ret1m": -0.36,
      "ret3m": -0.33,
      "ret6m": -1.69,
      "ret1y": -2.57,
      "ret2y": 0.93,
      "ret3y": 7.18
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.782,
      "ret1w": -4.96,
      "ret1m": 7.61,
      "ret3m": -9.91,
      "ret6m": -26.3,
      "ret1y": -33.93,
      "ret2y": 25.05,
      "ret3y": 75.39
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.819,
      "ret1w": -1.42,
      "ret1m": 0.24,
      "ret3m": -4.29,
      "ret6m": -5.97,
      "ret1y": -4.6,
      "ret2y": -0.19,
      "ret3y": 20.13
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.5749,
      "ret1w": -1.05,
      "ret1m": -0.36,
      "ret3m": -5.73,
      "ret6m": -16.72,
      "ret1y": -26.4,
      "ret2y": -12.24,
      "ret3y": 14.86
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.0823,
      "ret1w": -3.04,
      "ret1m": 2.95,
      "ret3m": -7.54,
      "ret6m": -13.5,
      "ret1y": -13.82,
      "ret2y": 0.33,
      "ret3y": 21.69
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.9221,
      "ret1w": 0.33,
      "ret1m": -0.31,
      "ret3m": -0.42,
      "ret6m": -1.37,
      "ret1y": -2.29,
      "ret2y": -5.62,
      "ret3y": -3.76
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.1149,
      "ret1w": -2.53,
      "ret1m": -0.09,
      "ret3m": -9.01,
      "ret6m": -20.2,
      "ret1y": -27.86,
      "ret2y": 8.64,
      "ret3y": 42.47
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.242,
      "ret1w": -1.19,
      "ret1m": 0.31,
      "ret3m": -4.82,
      "ret6m": -8.38,
      "ret1y": -9.49,
      "ret2y": -4.8,
      "ret3y": 4.07
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.751,
      "ret1w": -2.34,
      "ret1m": 3.87,
      "ret3m": -5.18,
      "ret6m": -21.61,
      "ret1y": -17.92,
      "ret2y": -34.12,
      "ret3y": -19.07
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.1699,
      "ret1w": -4.68,
      "ret1m": 5.31,
      "ret3m": -9.05,
      "ret6m": -23.68,
      "ret1y": -31.16,
      "ret2y": 25.46,
      "ret3y": 84.48
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.4444,
      "ret1w": 0.32,
      "ret1m": 3.33,
      "ret3m": -3.91,
      "ret6m": -11.23,
      "ret1y": -6.26,
      "ret2y": 10.66,
      "ret3y": 40.11
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4973,
      "ret1w": -1.97,
      "ret1m": 1.13,
      "ret3m": -5.7,
      "ret6m": -14.75,
      "ret1y": -14.05,
      "ret2y": 4.8,
      "ret3y": 33.56
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1414,
      "ret1w": -2.06,
      "ret1m": 2.55,
      "ret3m": -4.28,
      "ret6m": -14.43,
      "ret1y": -17.42,
      "ret2y": -2.11,
      "ret3y": 16.27
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.296,
      "ret1w": 0.86,
      "ret1m": 0.78,
      "ret3m": -1.44,
      "ret6m": 0.39,
      "ret1y": -1.44,
      "ret2y": 6.14,
      "ret3y": -7.92
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.796,
      "ret1w": 0.67,
      "ret1m": 3.34,
      "ret3m": -6.85,
      "ret6m": -15.28,
      "ret1y": -16.81,
      "ret2y": -15.2,
      "ret3y": 25.71
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.0535,
      "ret1w": -2.84,
      "ret1m": 0.91,
      "ret3m": -7.59,
      "ret6m": -19.79,
      "ret1y": -26.45,
      "ret2y": 7.33,
      "ret3y": 26.2
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0141,
      "ret1w": 0.07,
      "ret1m": 0.12,
      "ret3m": -0.09,
      "ret6m": 0.58,
      "ret1y": 1.0,
      "ret2y": 2.67,
      "ret3y": 3.52
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0017,
      "ret1w": 0.06,
      "ret1m": 0.12,
      "ret3m": -0.1,
      "ret6m": 0.6,
      "ret1y": 1.0,
      "ret2y": 2.73,
      "ret3y": 3.67
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.193,
      "ret1w": -0.67,
      "ret1m": -3.87,
      "ret3m": -2.05,
      "ret6m": -15.75,
      "ret1y": -22.73,
      "ret2y": -15.69,
      "ret3y": -2.69
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.182,
      "ret1w": -1.0,
      "ret1m": -4.67,
      "ret3m": -4.09,
      "ret6m": -22.82,
      "ret1y": -27.72,
      "ret2y": -17.69,
      "ret3y": 2.01
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3598,
      "ret1w": 0.59,
      "ret1m": -1.5,
      "ret3m": -6.54,
      "ret6m": -18.43,
      "ret1y": -19.51,
      "ret2y": -12.26,
      "ret3y": 27.08
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数增强C",
      "type": "指数型",
      "nav": 1.8192,
      "ret1w": -0.13,
      "ret1m": -2.65,
      "ret3m": -1.34,
      "ret6m": -14.73,
      "ret1y": -16.26,
      "ret2y": -7.21,
      "ret3y": 5.93
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数增强A",
      "type": "指数型",
      "nav": 1.8733,
      "ret1w": -0.12,
      "ret1m": -2.64,
      "ret3m": -1.31,
      "ret6m": -14.64,
      "ret1y": -16.09,
      "ret2y": -6.83,
      "ret3y": 6.78
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.6568,
      "ret1w": -0.9,
      "ret1m": -3.14,
      "ret3m": -3.44,
      "ret6m": -17.25,
      "ret1y": -21.77,
      "ret2y": -9.31,
      "ret3y": 7.51
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5752,
      "ret1w": -0.28,
      "ret1m": -2.79,
      "ret3m": -1.42,
      "ret6m": -11.82,
      "ret1y": -15.53,
      "ret2y": -10.96,
      "ret3y": 3.35
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4147,
      "ret1w": -0.09,
      "ret1m": -2.19,
      "ret3m": -3.93,
      "ret6m": -10.64,
      "ret1y": -12.66,
      "ret2y": -4.1,
      "ret3y": 17.65
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4612,
      "ret1w": -1.79,
      "ret1m": -6.97,
      "ret3m": -2.94,
      "ret6m": -25.3,
      "ret1y": -32.98,
      "ret2y": -18.06,
      "ret3y": 5.33
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 2.0012,
      "ret1w": 0.29,
      "ret1m": -1.37,
      "ret3m": -1.04,
      "ret6m": -7.24,
      "ret1y": -5.18,
      "ret2y": -9.33,
      "ret3y": 5.78
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4807,
      "ret1w": 0.08,
      "ret1m": 1.38,
      "ret3m": -1.69,
      "ret6m": -3.0,
      "ret1y": 1.32,
      "ret2y": 5.71,
      "ret3y": 27.02
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.1411,
      "ret1w": -2.41,
      "ret1m": 0.62,
      "ret3m": -4.99,
      "ret6m": -9.0,
      "ret1y": -11.83,
      "ret2y": -0.45,
      "ret3y": 14.14
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.1401,
      "ret1w": -0.79,
      "ret1m": -5.19,
      "ret3m": -4.01,
      "ret6m": -22.4,
      "ret1y": -29.54,
      "ret2y": -18.82,
      "ret3y": 0.71
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9597,
      "ret1w": -0.12,
      "ret1m": 7.88,
      "ret3m": 2.36,
      "ret6m": -18.0,
      "ret1y": -26.44,
      "ret2y": -11.68,
      "ret3y": 8.75
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9633,
      "ret1w": -0.12,
      "ret1m": 7.88,
      "ret3m": 2.38,
      "ret6m": -17.82,
      "ret1y": -26.24,
      "ret2y": -11.59,
      "ret3y": 8.44
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.1973,
      "ret1w": -1.53,
      "ret1m": -0.37,
      "ret3m": -2.63,
      "ret6m": -13.31,
      "ret1y": -23.25,
      "ret2y": -12.18,
      "ret3y": 5.55
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2259,
      "ret1w": -1.53,
      "ret1m": -0.36,
      "ret3m": -2.6,
      "ret6m": -13.24,
      "ret1y": -23.1,
      "ret2y": -11.83,
      "ret3y": 6.41
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.7108,
      "ret1w": -2.46,
      "ret1m": 4.39,
      "ret3m": 0.65,
      "ret6m": -13.12,
      "ret1y": -27.87,
      "ret2y": -8.35,
      "ret3y": 19.18
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1523,
      "ret1w": 0.05,
      "ret1m": 0.02,
      "ret3m": -0.73,
      "ret6m": -1.05,
      "ret1y": -1.36,
      "ret2y": 0.62,
      "ret3y": 4.03
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1729,
      "ret1w": 0.06,
      "ret1m": 0.02,
      "ret3m": -0.7,
      "ret6m": -0.97,
      "ret1y": -1.21,
      "ret2y": 0.93,
      "ret3y": 4.67
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0889,
      "ret1w": 0.04,
      "ret1m": 0.13,
      "ret3m": 0.03,
      "ret6m": 0.41,
      "ret1y": 0.73,
      "ret2y": 1.85,
      "ret3y": 3.13
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4108,
      "ret1w": 0.04,
      "ret1m": 0.21,
      "ret3m": -0.15,
      "ret6m": 0.06,
      "ret1y": 0.07,
      "ret2y": 0.55,
      "ret3y": 3.53
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4646,
      "ret1w": 0.03,
      "ret1m": 0.21,
      "ret3m": -0.12,
      "ret6m": 0.16,
      "ret1y": 0.27,
      "ret2y": 0.95,
      "ret3y": 4.36
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.8127,
      "ret1w": -1.02,
      "ret1m": -3.61,
      "ret3m": -2.93,
      "ret6m": -14.24,
      "ret1y": -12.66,
      "ret2y": 4.9,
      "ret3y": 25.73
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9603,
      "ret1w": -1.36,
      "ret1m": -3.39,
      "ret3m": -5.66,
      "ret6m": -22.68,
      "ret1y": -22.99,
      "ret2y": -15.63,
      "ret3y": 1.42
    }
  ],
  "fundHistories": {
    "671030": [
      {
        "date": "2026-11-10",
        "nav": 4.1531
      },
      {
        "date": "2026-11-11",
        "nav": 4.1941
      },
      {
        "date": "2026-11-12",
        "nav": 4.0547
      },
      {
        "date": "2026-11-13",
        "nav": 3.9422
      },
      {
        "date": "2026-11-16",
        "nav": 3.7654
      },
      {
        "date": "2026-11-17",
        "nav": 3.6692
      },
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
      }
    ],
    "580008": [
      {
        "date": "2026-11-10",
        "nav": 2.7698
      },
      {
        "date": "2026-11-11",
        "nav": 2.9077
      },
      {
        "date": "2026-11-12",
        "nav": 2.8623
      },
      {
        "date": "2026-11-13",
        "nav": 2.7462
      },
      {
        "date": "2026-11-16",
        "nav": 2.5977
      },
      {
        "date": "2026-11-17",
        "nav": 2.5898
      },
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
      }
    ],
    "540010": [
      {
        "date": "2026-11-10",
        "nav": 3.2385
      },
      {
        "date": "2026-11-11",
        "nav": 3.6009
      },
      {
        "date": "2026-11-12",
        "nav": 3.55
      },
      {
        "date": "2026-11-13",
        "nav": 3.2856
      },
      {
        "date": "2026-11-16",
        "nav": 2.9717
      },
      {
        "date": "2026-11-17",
        "nav": 2.889
      },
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
      }
    ],
    "540009": [
      {
        "date": "2026-11-10",
        "nav": 0.7694
      },
      {
        "date": "2026-11-11",
        "nav": 0.7554
      },
      {
        "date": "2026-11-12",
        "nav": 0.7561
      },
      {
        "date": "2026-11-13",
        "nav": 0.7682
      },
      {
        "date": "2026-11-16",
        "nav": 0.7771
      },
      {
        "date": "2026-11-17",
        "nav": 0.7803
      },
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
      }
    ],
    "540008": [
      {
        "date": "2026-11-10",
        "nav": 2.0589
      },
      {
        "date": "2026-11-11",
        "nav": 2.0244
      },
      {
        "date": "2026-11-12",
        "nav": 1.9904
      },
      {
        "date": "2026-11-13",
        "nav": 1.9441
      },
      {
        "date": "2026-11-16",
        "nav": 1.8989
      },
      {
        "date": "2026-11-17",
        "nav": 1.8709
      },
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
      }
    ],
    "540007": [
      {
        "date": "2026-11-10",
        "nav": 2.711
      },
      {
        "date": "2026-11-11",
        "nav": 2.7006
      },
      {
        "date": "2026-11-12",
        "nav": 2.6597
      },
      {
        "date": "2026-11-13",
        "nav": 2.6262
      },
      {
        "date": "2026-11-16",
        "nav": 2.5828
      },
      {
        "date": "2026-11-17",
        "nav": 2.5551
      },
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
      }
    ],
    "540006": [
      {
        "date": "2026-11-10",
        "nav": 5.399
      },
      {
        "date": "2026-11-11",
        "nav": 5.3769
      },
      {
        "date": "2026-11-12",
        "nav": 5.2924
      },
      {
        "date": "2026-11-13",
        "nav": 5.2623
      },
      {
        "date": "2026-11-16",
        "nav": 5.2611
      },
      {
        "date": "2026-11-17",
        "nav": 5.2786
      },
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
      }
    ],
    "519975": [
      {
        "date": "2026-11-10",
        "nav": 1.688
      },
      {
        "date": "2026-11-11",
        "nav": 1.712
      },
      {
        "date": "2026-11-12",
        "nav": 1.685
      },
      {
        "date": "2026-11-13",
        "nav": 1.643
      },
      {
        "date": "2026-11-16",
        "nav": 1.593
      },
      {
        "date": "2026-11-17",
        "nav": 1.579
      },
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
      }
    ],
    "519965": [
      {
        "date": "2026-11-10",
        "nav": 1.1314
      },
      {
        "date": "2026-11-11",
        "nav": 1.1528
      },
      {
        "date": "2026-11-12",
        "nav": 1.1367
      },
      {
        "date": "2026-11-13",
        "nav": 1.1062
      },
      {
        "date": "2026-11-16",
        "nav": 1.0732
      },
      {
        "date": "2026-11-17",
        "nav": 1.0691
      },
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
      }
    ],
    "519935": [
      {
        "date": "2026-11-10",
        "nav": 2.579
      },
      {
        "date": "2026-11-11",
        "nav": 2.648
      },
      {
        "date": "2026-11-12",
        "nav": 2.622
      },
      {
        "date": "2026-11-13",
        "nav": 2.548
      },
      {
        "date": "2026-11-16",
        "nav": 2.462
      },
      {
        "date": "2026-11-17",
        "nav": 2.466
      },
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
      }
    ],
    "519714": [
      {
        "date": "2026-11-10",
        "nav": 1.165
      },
      {
        "date": "2026-11-11",
        "nav": 1.145
      },
      {
        "date": "2026-11-12",
        "nav": 1.146
      },
      {
        "date": "2026-11-13",
        "nav": 1.159
      },
      {
        "date": "2026-11-16",
        "nav": 1.172
      },
      {
        "date": "2026-11-17",
        "nav": 1.178
      },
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
      }
    ],
    "519673": [
      {
        "date": "2026-11-10",
        "nav": 2.289
      },
      {
        "date": "2026-11-11",
        "nav": 2.298
      },
      {
        "date": "2026-11-12",
        "nav": 2.274
      },
      {
        "date": "2026-11-13",
        "nav": 2.225
      },
      {
        "date": "2026-11-16",
        "nav": 2.203
      },
      {
        "date": "2026-11-17",
        "nav": 2.179
      },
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
      }
    ],
    "519606": [
      {
        "date": "2026-11-10",
        "nav": 1.2195
      },
      {
        "date": "2026-11-11",
        "nav": 1.2662
      },
      {
        "date": "2026-11-12",
        "nav": 1.266
      },
      {
        "date": "2026-11-13",
        "nav": 1.2278
      },
      {
        "date": "2026-11-16",
        "nav": 1.1563
      },
      {
        "date": "2026-11-17",
        "nav": 1.188
      },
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
      }
    ],
    "519193": [
      {
        "date": "2026-11-10",
        "nav": 1.9277
      },
      {
        "date": "2026-11-11",
        "nav": 1.9086
      },
      {
        "date": "2026-11-12",
        "nav": 1.8971
      },
      {
        "date": "2026-11-13",
        "nav": 1.9039
      },
      {
        "date": "2026-11-16",
        "nav": 1.9103
      },
      {
        "date": "2026-11-17",
        "nav": 1.9111
      },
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
      }
    ],
    "501219": [
      {
        "date": "2026-11-10",
        "nav": 1.4272
      },
      {
        "date": "2026-11-11",
        "nav": 1.4592
      },
      {
        "date": "2026-11-12",
        "nav": 1.448
      },
      {
        "date": "2026-11-13",
        "nav": 1.4092
      },
      {
        "date": "2026-11-16",
        "nav": 1.3668
      },
      {
        "date": "2026-11-17",
        "nav": 1.3583
      },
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
      }
    ],
    "501201": [
      {
        "date": "2026-11-10",
        "nav": 1.4563
      },
      {
        "date": "2026-11-11",
        "nav": 1.5467
      },
      {
        "date": "2026-11-12",
        "nav": 1.5186
      },
      {
        "date": "2026-11-13",
        "nav": 1.415
      },
      {
        "date": "2026-11-16",
        "nav": 1.3045
      },
      {
        "date": "2026-11-17",
        "nav": 1.2769
      },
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
      }
    ],
    "450009": [
      {
        "date": "2026-11-10",
        "nav": 2.6046
      },
      {
        "date": "2026-11-11",
        "nav": 2.6006
      },
      {
        "date": "2026-11-12",
        "nav": 2.574
      },
      {
        "date": "2026-11-13",
        "nav": 2.5663
      },
      {
        "date": "2026-11-16",
        "nav": 2.5697
      },
      {
        "date": "2026-11-17",
        "nav": 2.5725
      },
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
      }
    ],
    "399011": [
      {
        "date": "2026-11-10",
        "nav": 0.949
      },
      {
        "date": "2026-11-11",
        "nav": 0.944
      },
      {
        "date": "2026-11-12",
        "nav": 0.945
      },
      {
        "date": "2026-11-13",
        "nav": 0.92
      },
      {
        "date": "2026-11-16",
        "nav": 0.895
      },
      {
        "date": "2026-11-17",
        "nav": 0.889
      },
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
      }
    ],
    "376510": [
      {
        "date": "2026-11-10",
        "nav": 2.4033
      },
      {
        "date": "2026-11-11",
        "nav": 2.377
      },
      {
        "date": "2026-11-12",
        "nav": 2.3746
      },
      {
        "date": "2026-11-13",
        "nav": 2.3994
      },
      {
        "date": "2026-11-16",
        "nav": 2.4334
      },
      {
        "date": "2026-11-17",
        "nav": 2.4482
      },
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
      }
    ],
    "360001": [
      {
        "date": "2026-11-10",
        "nav": 1.2123
      },
      {
        "date": "2026-11-11",
        "nav": 1.2288
      },
      {
        "date": "2026-11-12",
        "nav": 1.2135
      },
      {
        "date": "2026-11-13",
        "nav": 1.1933
      },
      {
        "date": "2026-11-16",
        "nav": 1.1657
      },
      {
        "date": "2026-11-17",
        "nav": 1.1614
      },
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
      }
    ],
    "970185": [
      {
        "date": "2026-11-10",
        "nav": 0.9751
      },
      {
        "date": "2026-11-11",
        "nav": 0.9964
      },
      {
        "date": "2026-11-12",
        "nav": 0.9867
      },
      {
        "date": "2026-11-13",
        "nav": 0.9517
      },
      {
        "date": "2026-11-16",
        "nav": 0.9228
      },
      {
        "date": "2026-11-17",
        "nav": 0.9115
      },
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
      }
    ],
    "970184": [
      {
        "date": "2026-11-10",
        "nav": 1.038
      },
      {
        "date": "2026-11-11",
        "nav": 1.0608
      },
      {
        "date": "2026-11-12",
        "nav": 1.0504
      },
      {
        "date": "2026-11-13",
        "nav": 1.0132
      },
      {
        "date": "2026-11-16",
        "nav": 0.9824
      },
      {
        "date": "2026-11-17",
        "nav": 0.9704
      },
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
      }
    ],
    "970121": [
      {
        "date": "2026-11-10",
        "nav": 1.0476
      },
      {
        "date": "2026-11-11",
        "nav": 1.0442
      },
      {
        "date": "2026-11-12",
        "nav": 1.0416
      },
      {
        "date": "2026-11-13",
        "nav": 1.0401
      },
      {
        "date": "2026-11-16",
        "nav": 1.0357
      },
      {
        "date": "2026-11-17",
        "nav": 1.0374
      },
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
      }
    ],
    "970119": [
      {
        "date": "2026-11-10",
        "nav": 1.0228
      },
      {
        "date": "2026-11-11",
        "nav": 1.0196
      },
      {
        "date": "2026-11-12",
        "nav": 1.017
      },
      {
        "date": "2026-11-13",
        "nav": 1.0156
      },
      {
        "date": "2026-11-16",
        "nav": 1.0113
      },
      {
        "date": "2026-11-17",
        "nav": 1.0131
      },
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
      }
    ],
    "970069": [
      {
        "date": "2026-11-10",
        "nav": 0.7145
      },
      {
        "date": "2026-11-11",
        "nav": 0.7111
      },
      {
        "date": "2026-11-12",
        "nav": 0.706
      },
      {
        "date": "2026-11-13",
        "nav": 0.7084
      },
      {
        "date": "2026-11-16",
        "nav": 0.7088
      },
      {
        "date": "2026-11-17",
        "nav": 0.7109
      },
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
      }
    ],
    "970067": [
      {
        "date": "2026-11-10",
        "nav": 0.7333
      },
      {
        "date": "2026-11-11",
        "nav": 0.7298
      },
      {
        "date": "2026-11-12",
        "nav": 0.7245
      },
      {
        "date": "2026-11-13",
        "nav": 0.727
      },
      {
        "date": "2026-11-16",
        "nav": 0.7274
      },
      {
        "date": "2026-11-17",
        "nav": 0.7297
      },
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
      }
    ],
    "959991": [
      {
        "date": "2026-11-10",
        "nav": 1.9691
      },
      {
        "date": "2026-11-11",
        "nav": 2.0428
      },
      {
        "date": "2026-11-12",
        "nav": 2.0235
      },
      {
        "date": "2026-11-13",
        "nav": 1.9624
      },
      {
        "date": "2026-11-16",
        "nav": 1.8875
      },
      {
        "date": "2026-11-17",
        "nav": 1.8705
      },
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
      }
    ],
    "952099": [
      {
        "date": "2026-11-10",
        "nav": 2.4122
      },
      {
        "date": "2026-11-11",
        "nav": 2.3956
      },
      {
        "date": "2026-11-12",
        "nav": 2.3501
      },
      {
        "date": "2026-11-13",
        "nav": 2.3103
      },
      {
        "date": "2026-11-16",
        "nav": 2.2627
      },
      {
        "date": "2026-11-17",
        "nav": 2.2412
      },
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
      }
    ],
    "952035": [
      {
        "date": "2026-11-10",
        "nav": 0.7391
      },
      {
        "date": "2026-11-11",
        "nav": 0.7412
      },
      {
        "date": "2026-11-12",
        "nav": 0.7225
      },
      {
        "date": "2026-11-13",
        "nav": 0.7118
      },
      {
        "date": "2026-11-16",
        "nav": 0.7018
      },
      {
        "date": "2026-11-17",
        "nav": 0.6924
      },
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
      }
    ],
    "952004": [
      {
        "date": "2026-11-10",
        "nav": 4.1157
      },
      {
        "date": "2026-11-11",
        "nav": 4.1316
      },
      {
        "date": "2026-11-12",
        "nav": 4.0131
      },
      {
        "date": "2026-11-13",
        "nav": 3.9531
      },
      {
        "date": "2026-11-16",
        "nav": 3.8389
      },
      {
        "date": "2026-11-17",
        "nav": 3.7916
      },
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
      }
    ],
    "881007": [
      {
        "date": "2026-11-10",
        "nav": 0.4533
      },
      {
        "date": "2026-11-11",
        "nav": 0.4534
      },
      {
        "date": "2026-11-12",
        "nav": 0.4538
      },
      {
        "date": "2026-11-13",
        "nav": 0.4521
      },
      {
        "date": "2026-11-16",
        "nav": 0.4487
      },
      {
        "date": "2026-11-17",
        "nav": 0.4497
      },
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
      }
    ],
    "880007": [
      {
        "date": "2026-11-10",
        "nav": 0.4623
      },
      {
        "date": "2026-11-11",
        "nav": 0.4624
      },
      {
        "date": "2026-11-12",
        "nav": 0.4628
      },
      {
        "date": "2026-11-13",
        "nav": 0.4612
      },
      {
        "date": "2026-11-16",
        "nav": 0.4577
      },
      {
        "date": "2026-11-17",
        "nav": 0.4587
      },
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
      }
    ],
    "770001": [
      {
        "date": "2026-11-10",
        "nav": 1.2567
      },
      {
        "date": "2026-11-11",
        "nav": 1.2546
      },
      {
        "date": "2026-11-12",
        "nav": 1.2529
      },
      {
        "date": "2026-11-13",
        "nav": 1.2565
      },
      {
        "date": "2026-11-16",
        "nav": 1.2614
      },
      {
        "date": "2026-11-17",
        "nav": 1.2629
      },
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
      }
    ],
    "762001": [
      {
        "date": "2026-11-10",
        "nav": 1.067
      },
      {
        "date": "2026-11-11",
        "nav": 1.0613
      },
      {
        "date": "2026-11-12",
        "nav": 1.0575
      },
      {
        "date": "2026-11-13",
        "nav": 1.0549
      },
      {
        "date": "2026-11-16",
        "nav": 1.0577
      },
      {
        "date": "2026-11-17",
        "nav": 1.0638
      },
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
      }
    ],
    "750005": [
      {
        "date": "2026-11-10",
        "nav": 1.1659
      },
      {
        "date": "2026-11-11",
        "nav": 1.1643
      },
      {
        "date": "2026-11-12",
        "nav": 1.1668
      },
      {
        "date": "2026-11-13",
        "nav": 1.1657
      },
      {
        "date": "2026-11-16",
        "nav": 1.168
      },
      {
        "date": "2026-11-17",
        "nav": 1.171
      },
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
      }
    ],
    "750001": [
      {
        "date": "2026-11-10",
        "nav": 2.7026
      },
      {
        "date": "2026-11-11",
        "nav": 2.7754
      },
      {
        "date": "2026-11-12",
        "nav": 2.7489
      },
      {
        "date": "2026-11-13",
        "nav": 2.6928
      },
      {
        "date": "2026-11-16",
        "nav": 2.628
      },
      {
        "date": "2026-11-17",
        "nav": 2.6013
      },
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
      }
    ],
    "740001": [
      {
        "date": "2026-11-10",
        "nav": 2.149
      },
      {
        "date": "2026-11-11",
        "nav": 2.306
      },
      {
        "date": "2026-11-12",
        "nav": 2.31
      },
      {
        "date": "2026-11-13",
        "nav": 2.205
      },
      {
        "date": "2026-11-16",
        "nav": 2.061
      },
      {
        "date": "2026-11-17",
        "nav": 2.031
      },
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
      }
    ],
    "730002": [
      {
        "date": "2026-11-10",
        "nav": 1.5695
      },
      {
        "date": "2026-11-11",
        "nav": 1.5605
      },
      {
        "date": "2026-11-12",
        "nav": 1.5589
      },
      {
        "date": "2026-11-13",
        "nav": 1.5747
      },
      {
        "date": "2026-11-16",
        "nav": 1.602
      },
      {
        "date": "2026-11-17",
        "nav": 1.606
      },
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
      }
    ],
    "730001": [
      {
        "date": "2026-11-10",
        "nav": 0.5911
      },
      {
        "date": "2026-11-11",
        "nav": 0.591
      },
      {
        "date": "2026-11-12",
        "nav": 0.5708
      },
      {
        "date": "2026-11-13",
        "nav": 0.5514
      },
      {
        "date": "2026-11-16",
        "nav": 0.507
      },
      {
        "date": "2026-11-17",
        "nav": 0.4857
      },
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
      }
    ],
    "720001": [
      {
        "date": "2026-11-10",
        "nav": 8.83
      },
      {
        "date": "2026-11-11",
        "nav": 9.573
      },
      {
        "date": "2026-11-12",
        "nav": 9.455
      },
      {
        "date": "2026-11-13",
        "nav": 8.824
      },
      {
        "date": "2026-11-16",
        "nav": 8.064
      },
      {
        "date": "2026-11-17",
        "nav": 7.858
      },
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
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": 0.37,
      "nav": 3.7323,
      "price": 3.7323,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.53,
      "nav": 2.6621,
      "price": 2.6621,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": 0.62,
      "nav": 3.2982,
      "price": 3.2982,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": -0.27,
      "nav": 0.8033,
      "price": 0.8033,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": 0.27,
      "nav": 1.7475,
      "price": 1.7475,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": 0.15,
      "nav": 2.3776,
      "price": 2.3776,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": 0.16,
      "nav": 5.1825,
      "price": 5.1825,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": 0.21,
      "nav": 1.579,
      "price": 1.579,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": 0.23,
      "nav": 1.0938,
      "price": 1.0938,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": 0.32,
      "nav": 2.441,
      "price": 2.441,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.26,
      "nav": 1.222,
      "price": 1.222,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": 0.14,
      "nav": 2.042,
      "price": 2.042,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": 0.33,
      "nav": 1.3167,
      "price": 1.3167,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.15,
      "nav": 1.9337,
      "price": 1.9337,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": 0.16,
      "nav": 1.3785,
      "price": 1.3785,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": 0.43,
      "nav": 1.393,
      "price": 1.393,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.0,
      "nav": 2.5907,
      "price": 2.5907,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": 0.15,
      "nav": 0.901,
      "price": 0.901,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.19,
      "nav": 2.4996,
      "price": 2.4996,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": 0.17,
      "nav": 1.1603,
      "price": 1.1603,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 11.05,
      "sharpe": -2.02,
      "calmar": -2.02
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 15.98,
      "sharpe": -2.93,
      "calmar": -2.93
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 18.54,
      "sharpe": -2.59,
      "calmar": -2.59
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 8.23,
      "sharpe": 1.85,
      "calmar": 1.85
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 8.04,
      "sharpe": -2.66,
      "calmar": -2.66
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 4.56,
      "sharpe": -2.42,
      "calmar": -2.42
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 4.94,
      "sharpe": -0.48,
      "calmar": -0.48
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 6.2,
      "sharpe": -2.33,
      "calmar": -2.33
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 6.86,
      "sharpe": -2.2,
      "calmar": -2.2
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 9.6,
      "sharpe": -2.57,
      "calmar": -2.57
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 7.88,
      "sharpe": 1.52,
      "calmar": 1.52
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 4.08,
      "sharpe": -1.41,
      "calmar": -1.41
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 9.75,
      "sharpe": -4.33,
      "calmar": -4.33
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 4.57,
      "sharpe": 0.75,
      "calmar": 0.75
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 4.7,
      "sharpe": -2.55,
      "calmar": -2.55
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 12.98,
      "sharpe": -3.76,
      "calmar": -3.76
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.12,
      "sharpe": 0.02,
      "calmar": 0.02
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 4.51,
      "sharpe": 0.55,
      "calmar": 0.55
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 5.67,
      "sharpe": 1.0,
      "calmar": 1.0
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 4.98,
      "sharpe": -1.08,
      "calmar": -1.08
    }
  ],
  "news": [
    {
      "title": "12月7日召开的中共中央政治局会议指出，明年经济工作要坚持稳中求进、以进促稳，保持宏观政策基本稳定，强化宏观政策与改革举措协同配合。实施更加积极有效的财政政策，实施适度宽松的货币政策，强化就业优先政策，加强各类政策协调配合。完善资本市场稳市机制，促进资本市场平稳健康发展。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:11",
      "impact": "neutral"
    },
    {
      "title": "12月7日，财政部、人力资源社会保障部公布《全国社会保障基金境内投资管理办法》（以下简称《办法》）。该《办法》自2027年1月1日起施行。财政部有关负责人就《办法》相关问题回答了记者提问。业内人士表示，此次《办法》除了名称增加“境内”之外，投资比例放宽、建立健全长周期考核机制等多个关注点引发市场讨论。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:11",
      "impact": "neutral"
    },
    {
      "title": "12月7日，中共中央政治局召开会议，分析研究2027年经济工作。作为即将召开的“中央经济工作会议”前瞻，记者注意到，相比于去年12月政治局会议，本次会议有八处表述变化。这些表述变化如何指引明年经济工作？围绕这些变化，每经记者展开采访。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:24",
      "impact": "neutral"
    },
    {
      "title": "12月8日，人民日报发表金社平文章《百年变局中，“稳”是一种“硬通货”——中国稳定发展为全球注入确定性》。文章指出，以自身之稳应世界之变，以发展之进谋长远之势。中国正以实打实的发展成效，向世界传递确定性、注入正能量。中国超大规模市场的供给与需求双端能力，是当前维持物价稳定、夯实增长韧性的关键支撑。中国超大规模市场，也为全球企业开辟更多元的发展机遇。百年变局加速演进，前路难免还有风高浪急、有艰巨挑战，但“我国经济发展基础稳、韧性强、后劲足”“长期向好的支撑条件和基本趋势没有变”。中国经济，将依然是全球经济增长最强大、最稳定、最可靠的动力源。一个稳定发展、开放包容的中国，将始终与世界相向而行，在互利共赢中书写共同繁荣。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:40",
      "impact": "neutral"
    },
    {
      "title": "新华财经北京12月8日电北京居民张先生近日将使用近十年的旧车，替换为带有智驾系统的新能源车。这份消费选择的背后，是政策红利与市场让利的双向加持：标价约18万元的新能源汽车，用上新能源车置换更新补贴，叠加品牌年底活动和门店补贴、旧车回收价格等，省下近4万元。这是张先生的一笔“明白账”，也是促消费相关政策提升消费意愿、激活消费潜力的一笔“民生账”。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:23",
      "impact": "neutral"
    },
    {
      "title": "上证报中国证券网讯（记者卢伊）中共中央政治局12月7日召开会议指出，明年经济工作要坚持稳中求进、以进促稳，保持宏观政策基本稳定，强化宏观政策与改革举措协同配合。实施更加积极有效的财政政策，实施适度宽松的货币政策，强化就业优先政策，加强各类政策协调配合。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:18",
      "impact": "neutral"
    },
    {
      "title": "先进制造业把现代化产业体系的“骨架”挺起来人民日报记者沈靖然先进制造业，现代化产业体系的骨干。9月16日至17日，全国先进制造业大会在北京召开。“十五五”开局之年，先进制造业在新故相推中生机勃发、奔驰向前。一线探访重庆两江新区，赛力斯超级工厂总装车间。底盘合装站，庞大的车身与底盘在AI（人工智能）视觉引导下精准对位，动态精度稳定于±0.5毫米，引导定位精度稳定在±0.2毫米。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:16",
      "impact": "neutral"
    },
    {
      "title": "核心主线：12月7日，美国股市正式开启每周5天、每天23小时的交易模式，标志着全球最大股票市场迈入近全天候交易时代，同时也给亚洲等全球其他股票市场带来了新的竞争压力。分析认为，延长交易时间旨在打破时区限制，让全球投资者能够更及时地对突发新闻和市场变化作出反应，进一步提升美国资本市场的吸引力。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:11",
      "impact": "neutral"
    },
    {
      "title": "12月7日，中共中央政治局召开会议，分析研究2027年经济工作。会议强调，做好明年经济工作，要“把实施扩大内需战略和就业优先战略摆在突出位置”。扩大内需作为战略方针于1998年首次提出，此后被视为我国长期战略方针和基本立足点。扩大内需战略主要通过促消费、扩投资，增强国内市场活力，应对外部冲击和经济波动。我国作为一个处在城镇化进程中的人口大国，就业优先同样不是新命题。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:08",
      "impact": "neutral"
    },
    {
      "title": "中共中央政治局12月7日召开会议，分析研究2027年经济工作。会议提出“实施更加积极有效的财政政策，实施适度宽松的货币政策”、“完善资本市场稳市机制，促进资本市场平稳健康发展”等内容。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:03",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 46,
    "label": "中性",
    "upDownRatio": "2,022/1,988",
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
