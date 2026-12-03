// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-03 12:28:14
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-03 12:28 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-03",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3664.02,
      "change": -3.74,
      "changePct": "-0.10%",
      "high": 3673.76,
      "low": 3649.47,
      "volume": 442983642.0,
      "amount": 728719920000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 11035.2,
      "change": -27.23,
      "changePct": "-0.25%",
      "high": 11145.64,
      "low": 10996.98,
      "volume": 604039835.0,
      "amount": 899550390000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2464.51,
      "change": -19.79,
      "changePct": "-0.80%",
      "high": 2503.83,
      "low": 2455.04,
      "volume": 183358086.0,
      "amount": 421724640000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1383.2,
      "change": -14.54,
      "changePct": "-1.04%",
      "high": 1399.98,
      "low": 1373.1,
      "volume": 8418104.0,
      "amount": 87249400000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 4059.93,
      "change": -16.16,
      "changePct": "-0.40%",
      "high": 4075.64,
      "low": 4045.48,
      "volume": 148880357.0,
      "amount": 375097700000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6594.31,
      "change": 21.47,
      "changePct": "+0.33%",
      "high": 6661.56,
      "low": 6553.83,
      "volume": 141466440.0,
      "amount": 315753400000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "2.83万亿",
      "label": "成交额",
      "rawAmount": 2828095450000.0,
      "change": ""
    },
    "upDown": {
      "val": "2,698/1,650",
      "label": "涨/跌家数",
      "rawUp": 2698,
      "rawDown": 1650,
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
    "totalInflow": 5.71,
    "totalOutflow": 0,
    "netFlow": 5.71,
    "netFlowTrend": [
      1.14,
      2.28,
      3.43,
      4.57,
      5.71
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
      "name": "创新药",
      "inflow": 1.26,
      "pct": 0.25
    },
    {
      "name": "有色",
      "inflow": 1.2,
      "pct": 0.68
    },
    {
      "name": "军工",
      "inflow": 0.84,
      "pct": 0.3
    },
    {
      "name": "医疗",
      "inflow": 0.76,
      "pct": 0.3
    },
    {
      "name": "医药",
      "inflow": 0.62,
      "pct": 0.53
    },
    {
      "name": "新能源",
      "inflow": 0.44,
      "pct": 0.26
    },
    {
      "name": "地产",
      "inflow": 0.27,
      "pct": 0.09
    },
    {
      "name": "新能源车",
      "inflow": 0.2,
      "pct": 0.48
    },
    {
      "name": "食品",
      "inflow": 0.07,
      "pct": 0.19
    },
    {
      "name": "计算机",
      "inflow": 0.05,
      "pct": 0.2
    },
    {
      "name": "钢铁",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "人工智能",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "农业",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "云计算",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "基建",
      "inflow": -0.01,
      "pct": -0.11
    },
    {
      "name": "游戏",
      "inflow": -0.14,
      "pct": -0.11
    },
    {
      "name": "传媒",
      "inflow": -0.86,
      "pct": -0.26
    },
    {
      "name": "券商",
      "inflow": -1.31,
      "pct": -0.43
    },
    {
      "name": "白酒",
      "inflow": -1.37,
      "pct": -0.22
    },
    {
      "name": "银行",
      "inflow": -2.49,
      "pct": -0.33
    }
  ],
  "sectors": [
    {
      "name": "有色",
      "code": "512400",
      "price": 1.342,
      "changePct": 0.68,
      "change": 0.009,
      "turnover": 3.99
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.382,
      "changePct": 0.53,
      "change": 0.002,
      "turnover": 2.06
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.25,
      "changePct": 0.48,
      "change": 0.006,
      "turnover": 0.67
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.988,
      "changePct": 0.3,
      "change": 0.003,
      "turnover": 2.8
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.331,
      "changePct": 0.3,
      "change": 0.001,
      "turnover": 2.52
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.898,
      "changePct": 0.26,
      "change": 0.005,
      "turnover": 1.46
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.795,
      "changePct": 0.25,
      "change": 0.002,
      "turnover": 4.2
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 1.024,
      "changePct": 0.2,
      "change": 0.002,
      "turnover": 0.18
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.526,
      "changePct": 0.19,
      "change": 0.001,
      "turnover": 0.23
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.068,
      "changePct": 0.09,
      "change": 0.001,
      "turnover": 0.91
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.012,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 0.33
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.814,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 1.53
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.701,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 0.26
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.464,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 1.49
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.917,
      "changePct": -0.11,
      "change": -0.001,
      "turnover": 0.45
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.935,
      "changePct": -0.11,
      "change": -0.001,
      "turnover": 0.03
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.448,
      "changePct": -0.22,
      "change": -0.001,
      "turnover": 4.56
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.755,
      "changePct": -0.26,
      "change": -0.002,
      "turnover": 2.86
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.9,
      "changePct": -0.33,
      "change": -0.003,
      "turnover": 8.31
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.467,
      "changePct": -0.43,
      "change": -0.002,
      "turnover": 4.36
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.398,
      "changePct": -0.43,
      "change": -0.006,
      "turnover": 0.43
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.45,
      "changePct": -0.44,
      "change": -0.002,
      "turnover": 24.24
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.667,
      "changePct": -0.45,
      "change": -0.003,
      "turnover": 0.89
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.144,
      "changePct": -0.69,
      "change": -0.008,
      "turnover": 3.43
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.698,
      "changePct": -0.99,
      "change": -0.007,
      "turnover": 5.11
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.841,
      "changePct": -1.41,
      "change": -0.012,
      "turnover": 8.48
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.657,
      "changePct": -1.5,
      "change": -0.01,
      "turnover": 0.33
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.917,
      "changePct": -1.82,
      "change": -0.017,
      "turnover": 4.86
    }
  ],
  "etfFlow": [
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.639,
      "changePct": 0.51,
      "amount": 22.08,
      "netFlow": 5.52
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.382,
      "changePct": 0.53,
      "amount": 2.06,
      "netFlow": 0.52
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.898,
      "changePct": 0.26,
      "amount": 1.46,
      "netFlow": 0.36
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.467,
      "changePct": -0.43,
      "amount": 4.36,
      "netFlow": -1.09
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 4.011,
      "changePct": -0.57,
      "amount": 6.38,
      "netFlow": -1.6
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.313,
      "changePct": -0.46,
      "amount": 7.66,
      "netFlow": -1.91
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.841,
      "changePct": -1.41,
      "amount": 8.48,
      "netFlow": -2.12
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.895,
      "changePct": -0.48,
      "amount": 16.42,
      "netFlow": -4.11
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.129,
      "changePct": -0.53,
      "amount": 24.56,
      "netFlow": -6.14
    },
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.459,
      "changePct": -1.22,
      "amount": 88.3,
      "netFlow": -22.07
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.129,
      "changePct": -0.53,
      "amount": 24.56,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.895,
      "changePct": -0.48,
      "amount": 16.42,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.639,
      "changePct": 0.51,
      "amount": 22.08,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.313,
      "changePct": -0.46,
      "amount": 7.66,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 4.011,
      "changePct": -0.57,
      "amount": 6.38,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "有色",
      "turnover": 3.99,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医药",
      "turnover": 2.06,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源车",
      "turnover": 0.67,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 2.8,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 2.52,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 1.46,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 4.2,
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
      "name": "食品",
      "turnover": 0.23,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "地产",
      "turnover": 0.91,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.33,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "人工智能",
      "turnover": 1.53,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "农业",
      "turnover": 0.26,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "云计算",
      "turnover": 1.49,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "游戏",
      "turnover": 0.45,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "基建",
      "turnover": 0.03,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "白酒",
      "turnover": 4.56,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "传媒",
      "turnover": 2.86,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "银行",
      "turnover": 8.31,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 4.36,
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
      "nav": 3.9403,
      "ret1w": -2.2,
      "ret1m": 19.46,
      "ret3m": 8.72,
      "ret6m": -14.93,
      "ret1y": -20.28,
      "ret2y": 3.66,
      "ret3y": 68.45
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.9113,
      "ret1w": 0.82,
      "ret1m": 13.75,
      "ret3m": 3.36,
      "ret6m": -28.81,
      "ret1y": -42.43,
      "ret2y": -25.15,
      "ret3y": 5.67
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.7293,
      "ret1w": 1.86,
      "ret1m": 28.58,
      "ret3m": 12.35,
      "ret6m": -32.47,
      "ret1y": -36.77,
      "ret2y": 13.29,
      "ret3y": 88.69
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.7674,
      "ret1w": 0.58,
      "ret1m": -0.14,
      "ret3m": 1.55,
      "ret6m": 6.41,
      "ret1y": 10.23,
      "ret2y": -3.65,
      "ret3y": 2.5
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.8116,
      "ret1w": -0.26,
      "ret1m": 2.94,
      "ret3m": -6.71,
      "ret6m": -12.26,
      "ret1y": -26.93,
      "ret2y": -32.79,
      "ret3y": -29.98
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.4291,
      "ret1w": -0.21,
      "ret1m": 2.2,
      "ret3m": -5.28,
      "ret6m": -9.58,
      "ret1y": -21.67,
      "ret2y": -29.53,
      "ret3y": -3.24
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.2649,
      "ret1w": -1.16,
      "ret1m": 2.86,
      "ret3m": -0.93,
      "ret6m": -4.19,
      "ret1y": -4.37,
      "ret2y": -0.88,
      "ret3y": 28.29
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.668,
      "ret1w": 0.42,
      "ret1m": 14.25,
      "ret3m": 3.99,
      "ret6m": -12.62,
      "ret1y": -17.14,
      "ret2y": -6.24,
      "ret3y": 23.83
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1489,
      "ret1w": -0.03,
      "ret1m": 11.12,
      "ret3m": 4.7,
      "ret6m": -14.33,
      "ret1y": -18.86,
      "ret2y": -6.43,
      "ret3y": 9.51
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.562,
      "ret1w": -1.35,
      "ret1m": 8.84,
      "ret3m": 4.57,
      "ret6m": -24.87,
      "ret1y": -26.97,
      "ret2y": 19.38,
      "ret3y": 101.26
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.173,
      "ret1w": 0.43,
      "ret1m": 2.89,
      "ret3m": 0.43,
      "ret6m": 4.83,
      "ret1y": 9.32,
      "ret2y": -6.24,
      "ret3y": -7.93
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.107,
      "ret1w": 0.86,
      "ret1m": 9.91,
      "ret3m": -4.79,
      "ret6m": -10.61,
      "ret1y": -9.45,
      "ret2y": -16.06,
      "ret3y": -4.1
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.3703,
      "ret1w": -0.86,
      "ret1m": 25.14,
      "ret3m": 31.19,
      "ret6m": -18.37,
      "ret1y": -49.77,
      "ret2y": -51.17,
      "ret3y": -27.54
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.8815,
      "ret1w": -0.1,
      "ret1m": 1.42,
      "ret3m": -3.74,
      "ret6m": -3.73,
      "ret1y": 3.87,
      "ret2y": -1.39,
      "ret3y": -4.1
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.4526,
      "ret1w": 0.78,
      "ret1m": 13.03,
      "ret3m": 6.68,
      "ret6m": -12.18,
      "ret1y": -17.32,
      "ret2y": -5.75,
      "ret3y": 21.1
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.5431,
      "ret1w": -0.48,
      "ret1m": 27.38,
      "ret3m": 13.44,
      "ret6m": -33.45,
      "ret1y": -46.46,
      "ret2y": 15.59,
      "ret3y": 50.05
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.5833,
      "ret1w": -0.25,
      "ret1m": 3.55,
      "ret3m": 0.93,
      "ret6m": 0.65,
      "ret1y": -1.77,
      "ret2y": -3.86,
      "ret3y": 2.76
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.916,
      "ret1w": 0.88,
      "ret1m": 7.26,
      "ret3m": 5.05,
      "ret6m": -11.24,
      "ret1y": 3.74,
      "ret2y": -11.5,
      "ret3y": -17.48
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.4224,
      "ret1w": 0.14,
      "ret1m": 0.07,
      "ret3m": -0.44,
      "ret6m": 2.77,
      "ret1y": 4.23,
      "ret2y": 2.07,
      "ret3y": 11.11
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.2091,
      "ret1w": 0.56,
      "ret1m": 10.18,
      "ret3m": 5.15,
      "ret6m": -9.14,
      "ret1y": -6.23,
      "ret2y": 3.39,
      "ret3y": 33.6
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9994,
      "ret1w": -0.46,
      "ret1m": 14.13,
      "ret3m": 7.07,
      "ret6m": -20.14,
      "ret1y": -27.44,
      "ret2y": -11.51,
      "ret3y": 7.31
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0642,
      "ret1w": -0.46,
      "ret1m": 14.14,
      "ret3m": 7.11,
      "ret6m": -20.05,
      "ret1y": -27.3,
      "ret2y": -11.16,
      "ret3y": 8.16
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0253,
      "ret1w": -0.1,
      "ret1m": 0.47,
      "ret3m": -1.89,
      "ret6m": -5.48,
      "ret1y": -8.23,
      "ret2y": -5.35,
      "ret3y": 0.2
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0015,
      "ret1w": -0.09,
      "ret1m": 0.49,
      "ret3m": -1.84,
      "ret6m": -5.34,
      "ret1y": -7.95,
      "ret2y": -4.76,
      "ret3y": 1.42
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.692,
      "ret1w": 0.28,
      "ret1m": 0.87,
      "ret3m": -1.59,
      "ret6m": -4.08,
      "ret1y": -7.52,
      "ret2y": -14.46,
      "ret3y": -0.56
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7104,
      "ret1w": 0.28,
      "ret1m": 0.88,
      "ret3m": -1.55,
      "ret6m": -3.96,
      "ret1y": -7.29,
      "ret2y": -14.03,
      "ret3y": 0.42
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 2.0694,
      "ret1w": -1.26,
      "ret1m": 9.34,
      "ret3m": 6.42,
      "ret6m": -24.96,
      "ret1y": -35.37,
      "ret2y": 8.35,
      "ret3y": 79.76
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2619,
      "ret1w": -0.26,
      "ret1m": 6.9,
      "ret3m": 1.96,
      "ret6m": -10.47,
      "ret1y": -12.34,
      "ret2y": 6.88,
      "ret3y": 44.24
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6882,
      "ret1w": -0.38,
      "ret1m": 8.17,
      "ret3m": 0.94,
      "ret6m": -7.41,
      "ret1y": -17.46,
      "ret2y": -15.56,
      "ret3y": -5.17
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.8594,
      "ret1w": -0.37,
      "ret1m": 7.24,
      "ret3m": 4.06,
      "ret6m": -7.73,
      "ret1y": -12.93,
      "ret2y": 27.47,
      "ret3y": 87.09
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4555,
      "ret1w": -0.22,
      "ret1m": 3.5,
      "ret3m": -1.6,
      "ret6m": -9.8,
      "ret1y": -16.13,
      "ret2y": 0.55,
      "ret3y": 22.98
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4647,
      "ret1w": -0.21,
      "ret1m": 3.52,
      "ret3m": -1.57,
      "ret6m": -9.71,
      "ret1y": -15.97,
      "ret2y": 0.96,
      "ret3y": 23.99
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.26,
      "ret1w": -0.19,
      "ret1m": 0.66,
      "ret3m": 0.23,
      "ret6m": -2.0,
      "ret1y": -2.95,
      "ret2y": -2.22,
      "ret3y": 0.02
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0489,
      "ret1w": 0.21,
      "ret1m": 0.35,
      "ret3m": -2.71,
      "ret6m": -6.96,
      "ret1y": -3.27,
      "ret2y": -10.2,
      "ret3y": -0.82
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合发起A",
      "type": "混合型",
      "nav": 1.1638,
      "ret1w": -0.28,
      "ret1m": 0.09,
      "ret3m": 1.03,
      "ret6m": -16.95,
      "ret1y": -28.59,
      "ret2y": -22.73,
      "ret3y": -18.26
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.7903,
      "ret1w": -0.68,
      "ret1m": 5.85,
      "ret3m": 1.9,
      "ret6m": -7.99,
      "ret1y": -10.38,
      "ret2y": -0.06,
      "ret3y": 27.29
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.31,
      "ret1w": -1.16,
      "ret1m": 15.27,
      "ret3m": 12.9,
      "ret6m": -29.31,
      "ret1y": -46.81,
      "ret2y": 6.65,
      "ret3y": 81.46
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.5783,
      "ret1w": -0.05,
      "ret1m": -0.88,
      "ret3m": 0.95,
      "ret6m": 4.14,
      "ret1y": 7.08,
      "ret2y": 4.88,
      "ret3y": 5.26
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.5248,
      "ret1w": -1.28,
      "ret1m": 16.83,
      "ret3m": -1.22,
      "ret6m": -18.04,
      "ret1y": -29.6,
      "ret2y": -3.92,
      "ret3y": -15.04
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 9.574,
      "ret1w": -0.32,
      "ret1m": 16.25,
      "ret3m": 14.71,
      "ret6m": -31.13,
      "ret1y": -36.92,
      "ret2y": 28.6,
      "ret3y": 122.81
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0459,
      "ret1w": -0.05,
      "ret1m": 0.45,
      "ret3m": -0.28,
      "ret6m": -1.79,
      "ret1y": -3.4,
      "ret2y": -1.09,
      "ret3y": 1.5
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.0938,
      "ret1w": -0.05,
      "ret1m": 0.45,
      "ret3m": -0.26,
      "ret6m": -1.77,
      "ret1y": -3.31,
      "ret2y": -0.89,
      "ret3y": 2.12
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0676,
      "ret1w": 0.01,
      "ret1m": 0.08,
      "ret3m": 0.05,
      "ret6m": 0.31,
      "ret1y": 0.53,
      "ret2y": 1.49,
      "ret3y": 2.57
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1021,
      "ret1w": 0.01,
      "ret1m": 0.06,
      "ret3m": 0.0,
      "ret6m": 0.28,
      "ret1y": 0.54,
      "ret2y": 1.47,
      "ret3y": 3.63
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1121,
      "ret1w": 0.01,
      "ret1m": 0.07,
      "ret3m": 0.02,
      "ret6m": 0.33,
      "ret1y": 0.63,
      "ret2y": 1.67,
      "ret3y": 4.05
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0789,
      "ret1w": 0.01,
      "ret1m": 0.08,
      "ret3m": 0.07,
      "ret6m": 0.25,
      "ret1y": 0.54,
      "ret2y": 1.47,
      "ret3y": 2.52
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0942,
      "ret1w": 0.01,
      "ret1m": 0.09,
      "ret3m": 0.1,
      "ret6m": 0.33,
      "ret1y": 0.69,
      "ret2y": 1.78,
      "ret3y": 3.17
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 1.0074,
      "ret1w": -0.04,
      "ret1m": 3.22,
      "ret3m": 0.82,
      "ret6m": -5.5,
      "ret1y": -8.21,
      "ret2y": 0.02,
      "ret3y": 4.47
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1608,
      "ret1w": 0.04,
      "ret1m": 4.32,
      "ret3m": 1.13,
      "ret6m": -4.87,
      "ret1y": -7.81,
      "ret2y": -3.25,
      "ret3y": -0.56
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0148,
      "ret1w": -0.03,
      "ret1m": 3.22,
      "ret3m": 0.85,
      "ret6m": -5.4,
      "ret1y": -8.03,
      "ret2y": 0.42,
      "ret3y": 5.32
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.044,
      "ret1w": 0.02,
      "ret1m": 0.03,
      "ret3m": -0.1,
      "ret6m": 0.19,
      "ret1y": 0.5,
      "ret2y": 1.52,
      "ret3y": 3.25
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.1018,
      "ret1w": -0.25,
      "ret1m": 2.32,
      "ret3m": 0.82,
      "ret6m": -5.3,
      "ret1y": -8.99,
      "ret2y": -6.33,
      "ret3y": -0.33
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.1983,
      "ret1w": -0.03,
      "ret1m": 0.28,
      "ret3m": -0.45,
      "ret6m": -1.47,
      "ret1y": -2.21,
      "ret2y": 0.82,
      "ret3y": 9.07
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1205,
      "ret1w": -0.06,
      "ret1m": 1.18,
      "ret3m": 0.51,
      "ret6m": -1.53,
      "ret1y": -2.73,
      "ret2y": 1.13,
      "ret3y": 6.85
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1919,
      "ret1w": -0.07,
      "ret1m": 1.19,
      "ret3m": 0.53,
      "ret6m": -1.44,
      "ret1y": -2.53,
      "ret2y": 1.53,
      "ret3y": 7.72
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.799,
      "ret1w": -1.15,
      "ret1m": 16.06,
      "ret3m": -11.47,
      "ret6m": -22.79,
      "ret1y": -34.63,
      "ret2y": 26.69,
      "ret3y": 82.64
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.8545,
      "ret1w": -0.08,
      "ret1m": 3.22,
      "ret3m": -1.82,
      "ret6m": -3.98,
      "ret1y": -3.83,
      "ret2y": 1.51,
      "ret3y": 23.14
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.6006,
      "ret1w": -0.14,
      "ret1m": 3.59,
      "ret3m": -2.75,
      "ret6m": -14.79,
      "ret1y": -24.42,
      "ret2y": -10.77,
      "ret3y": 16.87
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.1332,
      "ret1w": 0.66,
      "ret1m": 8.65,
      "ret3m": -4.39,
      "ret6m": -9.86,
      "ret1y": -11.81,
      "ret2y": 5.83,
      "ret3y": 26.86
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.9203,
      "ret1w": 0.02,
      "ret1m": -0.83,
      "ret3m": -0.48,
      "ret6m": -1.56,
      "ret1y": -2.55,
      "ret2y": -5.9,
      "ret3y": -3.78
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.1608,
      "ret1w": -0.88,
      "ret1m": 4.89,
      "ret3m": -5.7,
      "ret6m": -16.22,
      "ret1y": -27.46,
      "ret2y": 11.65,
      "ret3y": 48.3
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.3,
      "ret1w": 0.56,
      "ret1m": 3.61,
      "ret3m": -1.71,
      "ret6m": -6.4,
      "ret1y": -8.35,
      "ret2y": -3.35,
      "ret3y": 6.57
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.757,
      "ret1w": 0.0,
      "ret1m": 10.67,
      "ret3m": -3.69,
      "ret6m": -20.57,
      "ret1y": -19.38,
      "ret2y": -33.48,
      "ret3y": -17.81
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.2053,
      "ret1w": -0.83,
      "ret1m": 12.54,
      "ret3m": -10.32,
      "ret6m": -21.02,
      "ret1y": -31.46,
      "ret2y": 27.72,
      "ret3y": 92.27
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.4389,
      "ret1w": 1.03,
      "ret1m": 6.2,
      "ret3m": -5.81,
      "ret6m": -11.65,
      "ret1y": -7.31,
      "ret2y": 11.74,
      "ret3y": 39.44
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.5237,
      "ret1w": -0.46,
      "ret1m": 6.84,
      "ret3m": -4.64,
      "ret6m": -11.65,
      "ret1y": -13.93,
      "ret2y": 6.57,
      "ret3y": 37.65
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1533,
      "ret1w": -0.14,
      "ret1m": 6.69,
      "ret3m": -4.12,
      "ret6m": -12.37,
      "ret1y": -17.77,
      "ret2y": -1.29,
      "ret3y": 18.71
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.282,
      "ret1w": 0.55,
      "ret1m": 0.08,
      "ret3m": 0.47,
      "ret6m": -0.62,
      "ret1y": -0.62,
      "ret2y": 4.91,
      "ret3y": -9.57
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.744,
      "ret1w": 1.16,
      "ret1m": 3.56,
      "ret3m": -7.38,
      "ret6m": -16.79,
      "ret1y": -19.56,
      "ret2y": -17.54,
      "ret3y": 22.75
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.1467,
      "ret1w": -0.37,
      "ret1m": 6.11,
      "ret3m": -4.84,
      "ret6m": -16.47,
      "ret1y": -25.51,
      "ret2y": 10.42,
      "ret3y": 31.77
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0134,
      "ret1w": -0.02,
      "ret1m": 0.17,
      "ret3m": -0.02,
      "ret6m": 0.53,
      "ret1y": 0.91,
      "ret2y": 2.53,
      "ret3y": 3.5
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.001,
      "ret1w": -0.03,
      "ret1m": 0.15,
      "ret3m": -0.03,
      "ret6m": 0.55,
      "ret1y": 0.91,
      "ret2y": 2.58,
      "ret3y": 3.65
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.221,
      "ret1w": -0.49,
      "ret1m": 5.53,
      "ret3m": 2.01,
      "ret6m": -12.72,
      "ret1y": -22.87,
      "ret2y": -12.91,
      "ret3y": -0.16
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.271,
      "ret1w": -0.35,
      "ret1m": 9.08,
      "ret3m": 1.93,
      "ret6m": -18.86,
      "ret1y": -26.74,
      "ret2y": -13.02,
      "ret3y": 6.82
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3885,
      "ret1w": -0.39,
      "ret1m": 6.86,
      "ret3m": -3.57,
      "ret6m": -17.85,
      "ret1y": -20.52,
      "ret2y": -8.27,
      "ret3y": 31.86
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数增强C",
      "type": "指数型",
      "nav": 1.85,
      "ret1w": -0.45,
      "ret1m": 4.35,
      "ret3m": 1.25,
      "ret6m": -13.06,
      "ret1y": -16.76,
      "ret2y": -4.71,
      "ret3y": 8.45
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数增强A",
      "type": "指数型",
      "nav": 1.9049,
      "ret1w": -0.45,
      "ret1m": 4.36,
      "ret3m": 1.29,
      "ret6m": -12.97,
      "ret1y": -16.59,
      "ret2y": -4.32,
      "ret3y": 9.32
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.7165,
      "ret1w": 0.31,
      "ret1m": 11.72,
      "ret3m": 4.04,
      "ret6m": -14.23,
      "ret1y": -19.95,
      "ret2y": -4.74,
      "ret3y": 12.17
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.6,
      "ret1w": -0.36,
      "ret1m": 3.88,
      "ret3m": 1.21,
      "ret6m": -10.01,
      "ret1y": -16.17,
      "ret2y": -8.55,
      "ret3y": 5.5
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4508,
      "ret1w": 0.35,
      "ret1m": 9.47,
      "ret3m": 1.63,
      "ret6m": -8.15,
      "ret1y": -11.34,
      "ret2y": -0.59,
      "ret3y": 21.15
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.5456,
      "ret1w": 0.31,
      "ret1m": 10.46,
      "ret3m": 2.79,
      "ret6m": -19.98,
      "ret1y": -30.5,
      "ret2y": -12.46,
      "ret3y": 11.19
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 2.0108,
      "ret1w": -0.57,
      "ret1m": 1.56,
      "ret3m": -0.02,
      "ret6m": -7.08,
      "ret1y": -7.57,
      "ret2y": -8.38,
      "ret3y": 7.32
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4811,
      "ret1w": 1.13,
      "ret1m": 3.97,
      "ret3m": -0.77,
      "ret6m": -2.5,
      "ret1y": 1.04,
      "ret2y": 6.61,
      "ret3y": 27.46
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.1906,
      "ret1w": -0.58,
      "ret1m": 4.65,
      "ret3m": -2.07,
      "ret6m": -6.41,
      "ret1y": -11.1,
      "ret2y": 1.08,
      "ret3y": 17.78
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.2091,
      "ret1w": -0.71,
      "ret1m": 5.96,
      "ret3m": 0.05,
      "ret6m": -18.48,
      "ret1y": -29.33,
      "ret2y": -15.16,
      "ret3y": 4.44
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.956,
      "ret1w": -1.04,
      "ret1m": 4.88,
      "ret3m": 0.73,
      "ret6m": -19.15,
      "ret1y": -24.01,
      "ret2y": -12.93,
      "ret3y": 9.24
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9595,
      "ret1w": -1.04,
      "ret1m": 4.87,
      "ret3m": 0.75,
      "ret6m": -18.98,
      "ret1y": -23.82,
      "ret2y": -12.84,
      "ret3y": 8.92
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2182,
      "ret1w": 0.28,
      "ret1m": 5.42,
      "ret3m": 1.3,
      "ret6m": -12.16,
      "ret1y": -21.49,
      "ret2y": -10.93,
      "ret3y": 6.8
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2473,
      "ret1w": 0.27,
      "ret1m": 5.42,
      "ret3m": 1.33,
      "ret6m": -12.08,
      "ret1y": -21.34,
      "ret2y": -10.57,
      "ret3y": 7.66
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.7673,
      "ret1w": 1.91,
      "ret1m": 17.25,
      "ret3m": 4.78,
      "ret6m": -11.35,
      "ret1y": -23.28,
      "ret2y": -5.29,
      "ret3y": 22.49
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1534,
      "ret1w": 0.03,
      "ret1m": 0.61,
      "ret3m": -0.16,
      "ret6m": -0.97,
      "ret1y": -1.49,
      "ret2y": 0.79,
      "ret3y": 4.25
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.174,
      "ret1w": 0.03,
      "ret1m": 0.62,
      "ret3m": -0.14,
      "ret6m": -0.89,
      "ret1y": -1.34,
      "ret2y": 1.1,
      "ret3y": 4.89
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0885,
      "ret1w": 0.02,
      "ret1m": 0.09,
      "ret3m": 0.08,
      "ret6m": 0.39,
      "ret1y": 0.68,
      "ret2y": 1.81,
      "ret3y": 3.17
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4102,
      "ret1w": 0.02,
      "ret1m": 0.14,
      "ret3m": -0.06,
      "ret6m": 0.03,
      "ret1y": 0.04,
      "ret2y": 0.48,
      "ret3y": 3.7
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4639,
      "ret1w": 0.02,
      "ret1m": 0.15,
      "ret3m": -0.03,
      "ret6m": 0.12,
      "ret1y": 0.24,
      "ret2y": 0.89,
      "ret3y": 4.53
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.8749,
      "ret1w": -0.32,
      "ret1m": 8.09,
      "ret3m": 2.49,
      "ret6m": -10.24,
      "ret1y": -10.35,
      "ret2y": 9.36,
      "ret3y": 30.15
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 1.0028,
      "ret1w": 0.27,
      "ret1m": 10.78,
      "ret3m": 2.39,
      "ret6m": -18.86,
      "ret1y": -20.86,
      "ret2y": -11.83,
      "ret3y": 7.0
    }
  ],
  "fundHistories": {
    "671030": [
      {
        "date": "2026-11-06",
        "nav": 3.9103
      },
      {
        "date": "2026-11-09",
        "nav": 3.9763
      },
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
      }
    ],
    "580008": [
      {
        "date": "2026-11-05",
        "nav": 2.8472
      },
      {
        "date": "2026-11-06",
        "nav": 2.7114
      },
      {
        "date": "2026-11-09",
        "nav": 2.7247
      },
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
      }
    ],
    "540010": [
      {
        "date": "2026-11-05",
        "nav": 3.2882
      },
      {
        "date": "2026-11-06",
        "nav": 3.105
      },
      {
        "date": "2026-11-09",
        "nav": 3.1523
      },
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
      }
    ],
    "540009": [
      {
        "date": "2026-11-05",
        "nav": 0.7718
      },
      {
        "date": "2026-11-06",
        "nav": 0.7752
      },
      {
        "date": "2026-11-09",
        "nav": 0.7708
      },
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
      }
    ],
    "540008": [
      {
        "date": "2026-11-05",
        "nav": 2.139
      },
      {
        "date": "2026-11-06",
        "nav": 2.1093
      },
      {
        "date": "2026-11-09",
        "nav": 2.0587
      },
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
      }
    ],
    "540007": [
      {
        "date": "2026-11-05",
        "nav": 2.7511
      },
      {
        "date": "2026-11-06",
        "nav": 2.7049
      },
      {
        "date": "2026-11-09",
        "nav": 2.6832
      },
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
      }
    ],
    "540006": [
      {
        "date": "2026-11-05",
        "nav": 5.5333
      },
      {
        "date": "2026-11-06",
        "nav": 5.4671
      },
      {
        "date": "2026-11-09",
        "nav": 5.4013
      },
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
      }
    ],
    "519975": [
      {
        "date": "2026-11-06",
        "nav": 1.671
      },
      {
        "date": "2026-11-09",
        "nav": 1.667
      },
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
      }
    ],
    "519965": [
      {
        "date": "2026-11-06",
        "nav": 1.1281
      },
      {
        "date": "2026-11-09",
        "nav": 1.1247
      },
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
      }
    ],
    "519935": [
      {
        "date": "2026-11-06",
        "nav": 2.557
      },
      {
        "date": "2026-11-09",
        "nav": 2.549
      },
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
      }
    ],
    "519714": [
      {
        "date": "2026-11-06",
        "nav": 1.175
      },
      {
        "date": "2026-11-09",
        "nav": 1.166
      },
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
      }
    ],
    "519673": [
      {
        "date": "2026-11-06",
        "nav": 2.284
      },
      {
        "date": "2026-11-09",
        "nav": 2.264
      },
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
      }
    ],
    "519606": [
      {
        "date": "2026-11-06",
        "nav": 1.2109
      },
      {
        "date": "2026-11-09",
        "nav": 1.2027
      },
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
      }
    ],
    "519193": [
      {
        "date": "2026-11-06",
        "nav": 1.9555
      },
      {
        "date": "2026-11-09",
        "nav": 1.936
      },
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
      }
    ],
    "501219": [
      {
        "date": "2026-11-06",
        "nav": 1.4145
      },
      {
        "date": "2026-11-09",
        "nav": 1.4138
      },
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
      }
    ],
    "501201": [
      {
        "date": "2026-11-06",
        "nav": 1.4038
      },
      {
        "date": "2026-11-09",
        "nav": 1.4177
      },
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
      }
    ],
    "450009": [
      {
        "date": "2026-11-06",
        "nav": 2.5959
      },
      {
        "date": "2026-11-09",
        "nav": 2.5908
      },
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
      }
    ],
    "399011": [
      {
        "date": "2026-11-06",
        "nav": 0.947
      },
      {
        "date": "2026-11-09",
        "nav": 0.946
      },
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
      }
    ],
    "376510": [
      {
        "date": "2026-11-06",
        "nav": 2.4227
      },
      {
        "date": "2026-11-09",
        "nav": 2.4148
      },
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
      }
    ],
    "360001": [
      {
        "date": "2026-11-06",
        "nav": 1.1936
      },
      {
        "date": "2026-11-09",
        "nav": 1.1989
      },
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
      }
    ],
    "970185": [
      {
        "date": "2026-11-06",
        "nav": 0.965
      },
      {
        "date": "2026-11-09",
        "nav": 0.9686
      },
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
      }
    ],
    "970184": [
      {
        "date": "2026-11-06",
        "nav": 1.0272
      },
      {
        "date": "2026-11-09",
        "nav": 1.0311
      },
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
      }
    ],
    "970121": [
      {
        "date": "2026-11-06",
        "nav": 1.05
      },
      {
        "date": "2026-11-09",
        "nav": 1.0473
      },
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
      }
    ],
    "970119": [
      {
        "date": "2026-11-06",
        "nav": 1.0252
      },
      {
        "date": "2026-11-09",
        "nav": 1.0225
      },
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
      }
    ],
    "970069": [
      {
        "date": "2026-11-06",
        "nav": 0.7201
      },
      {
        "date": "2026-11-09",
        "nav": 0.7145
      },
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
      }
    ],
    "970067": [
      {
        "date": "2026-11-06",
        "nav": 0.739
      },
      {
        "date": "2026-11-09",
        "nav": 0.7332
      },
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
      }
    ],
    "959991": [
      {
        "date": "2026-11-06",
        "nav": 1.9338
      },
      {
        "date": "2026-11-09",
        "nav": 1.9521
      },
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
      }
    ],
    "952099": [
      {
        "date": "2026-11-06",
        "nav": 2.3767
      },
      {
        "date": "2026-11-09",
        "nav": 2.3685
      },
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
      }
    ],
    "952035": [
      {
        "date": "2026-11-06",
        "nav": 0.7255
      },
      {
        "date": "2026-11-09",
        "nav": 0.7239
      },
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
      }
    ],
    "952004": [
      {
        "date": "2026-11-06",
        "nav": 3.994
      },
      {
        "date": "2026-11-09",
        "nav": 3.9995
      },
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
      }
    ],
    "881007": [
      {
        "date": "2026-11-06",
        "nav": 0.4562
      },
      {
        "date": "2026-11-09",
        "nav": 0.4544
      },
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
      }
    ],
    "880007": [
      {
        "date": "2026-11-06",
        "nav": 0.4653
      },
      {
        "date": "2026-11-09",
        "nav": 0.4635
      },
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
      }
    ],
    "770001": [
      {
        "date": "2026-11-06",
        "nav": 1.2567
      },
      {
        "date": "2026-11-09",
        "nav": 1.2579
      },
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
      }
    ],
    "762001": [
      {
        "date": "2026-11-06",
        "nav": 1.0772
      },
      {
        "date": "2026-11-09",
        "nav": 1.0714
      },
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
      }
    ],
    "750005": [
      {
        "date": "2026-11-06",
        "nav": 1.1638
      },
      {
        "date": "2026-11-09",
        "nav": 1.1703
      },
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
      }
    ],
    "750001": [
      {
        "date": "2026-11-06",
        "nav": 2.6925
      },
      {
        "date": "2026-11-09",
        "nav": 2.6945
      },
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
      }
    ],
    "740001": [
      {
        "date": "2026-11-06",
        "nav": 2.084
      },
      {
        "date": "2026-11-09",
        "nav": 2.113
      },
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
      }
    ],
    "730002": [
      {
        "date": "2026-11-06",
        "nav": 1.564
      },
      {
        "date": "2026-11-09",
        "nav": 1.5692
      },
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
      }
    ],
    "730001": [
      {
        "date": "2026-11-06",
        "nav": 0.5544
      },
      {
        "date": "2026-11-09",
        "nav": 0.575
      },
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
      }
    ],
    "720001": [
      {
        "date": "2026-11-06",
        "nav": 8.55
      },
      {
        "date": "2026-11-09",
        "nav": 8.617
      },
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
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": -0.97,
      "nav": 3.9403,
      "price": 3.9403,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": -0.69,
      "nav": 2.9113,
      "price": 2.9113,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": -1.43,
      "nav": 3.7293,
      "price": 3.7293,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": 0.01,
      "nav": 0.7674,
      "price": 0.7674,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": -0.15,
      "nav": 1.8116,
      "price": 1.8116,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": -0.11,
      "nav": 2.4291,
      "price": 2.4291,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": -0.14,
      "nav": 5.2649,
      "price": 5.2649,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": -0.71,
      "nav": 1.668,
      "price": 1.668,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": -0.56,
      "nav": 1.1489,
      "price": 1.1489,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": -0.44,
      "nav": 2.562,
      "price": 2.562,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.14,
      "nav": 1.173,
      "price": 1.173,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": -0.5,
      "nav": 2.107,
      "price": 2.107,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": -1.26,
      "nav": 1.3703,
      "price": 1.3703,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 1.8815,
      "price": 1.8815,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": -0.65,
      "nav": 1.4526,
      "price": 1.4526,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": -1.37,
      "nav": 1.5431,
      "price": 1.5431,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.18,
      "nav": 2.5833,
      "price": 2.5833,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": -0.36,
      "nav": 0.916,
      "price": 0.916,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.0,
      "nav": 2.4224,
      "price": 2.4224,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": -0.51,
      "nav": 1.2091,
      "price": 1.2091,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 29.19,
      "sharpe": -0.83,
      "calmar": -0.83
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 20.62,
      "sharpe": -2.26,
      "calmar": -2.26
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 42.87,
      "sharpe": -1.09,
      "calmar": -1.09
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 0.21,
      "sharpe": 1.99,
      "calmar": 1.99
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 4.41,
      "sharpe": -3.39,
      "calmar": -3.39
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 3.3,
      "sharpe": -3.01,
      "calmar": -3.01
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 4.29,
      "sharpe": -0.56,
      "calmar": -0.56
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 21.38,
      "sharpe": -0.89,
      "calmar": -0.89
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 16.68,
      "sharpe": -1.17,
      "calmar": -1.17
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 13.26,
      "sharpe": -1.95,
      "calmar": -1.95
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 4.33,
      "sharpe": 1.18,
      "calmar": 1.18
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 14.87,
      "sharpe": -0.63,
      "calmar": -0.63
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 37.71,
      "sharpe": -1.65,
      "calmar": -1.65
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 2.13,
      "sharpe": 0.6,
      "calmar": 0.6
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 19.54,
      "sharpe": -0.96,
      "calmar": -0.96
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 41.07,
      "sharpe": -1.43,
      "calmar": -1.43
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 5.32,
      "sharpe": -0.21,
      "calmar": -0.21
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 10.89,
      "sharpe": 0.31,
      "calmar": 0.31
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 0.11,
      "sharpe": 0.83,
      "calmar": 0.83
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 15.27,
      "sharpe": -0.41,
      "calmar": -0.41
    }
  ],
  "news": [
    {
      "title": "新华财经北京12月3日电近期，市场监管总局公布2026年第三季度食品安全监督抽检情况。数据显示，全国市场监管部门共完成食品安全监督抽检218.4万批次，总体合格率为97.54%。米、面、油、肉、蛋、奶等大宗食品合格率为99.43%，同比上升0.08个百分点。餐饮食品、生干坚果与籽类食品、糕点、水产品等24类食品合格率与上年同期相比有所上升，食品安全状况总体稳定向好。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "20:22",
      "impact": "neutral"
    },
    {
      "title": "21世纪经济报道记者季媛媛“能否在公立医院开具原研药，很大程度取决于运气。”过去一年，这句感慨在慢病患者群体中时常能听到。格华止、络活喜、立普妥等长期用于糖尿病、高血压、高脂血症等慢性疾病治疗的经典原研品种，陆续从部分公立医院采购目录中淡出。患者持处方转向社区医疗机构与院外零售药店，往往遭遇显著价差。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "20:19",
      "impact": "neutral"
    },
    {
      "title": "12月3日，据中国铁路12306网站，《中国国家铁路集团有限公司铁路客运价格规则》将自2026年12月28日起施行。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "20:13",
      "impact": "neutral"
    },
    {
      "title": "随着近年越来越多大学毕业生选择“回炉”学技能，技工院校也越来越受关注。不久前闭幕的世界技能大赛以及近日人社部等5部门联合出台的《关于推进技工教育高质量特色发展的意见》（下称《意见》），再次让技工院校的现状以及未来发展趋势成为热点话题。“截至2025年底，全国共有技工院校2410所，在校生419万人，每年面向社会开展职业技能培训近600万人次。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "20:11",
      "impact": "neutral"
    },
    {
      "title": "资产规模近780亿元的浙江省浙商资产管理股份有限公司（简称“浙商资产”）启动战略重组。12月1日晚间，财通证券公告，拟通过全资子公司财通创新投资有限公司（简称“财通创新”）参与浙商资产战略重组。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "20:05",
      "impact": "neutral"
    },
    {
      "title": "界面新闻记者|陈靖12月2日，诚通证券发布公告称，经董事会及股东会审议通过，张威因工作调整卸任公司董事长、法定代表人职务，由中国诚通副总会计师兼财务部总经理吴平接任；同时免去夏小雄独立董事职务。本次调整与股东层面治理优化同步推进，根据公告，中国诚通已对旗下融通基金实施提级管理，张威将专职出任融通基金董事长，两家子公司的管理边界由此进一步厘清。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "20:04",
      "impact": "neutral"
    },
    {
      "title": "近日，在深圳市宝安区新桥街道，沛顿高端存储芯片封测及先进封装产业基地项目完成工程监理招标，即将进场施工。据悉，该项目总投资约60亿元，建成后可同时承载传统存储封测、2.5D先进封装、2.5D/3DS先进封装研发线。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "20:02",
      "impact": "neutral"
    },
    {
      "title": "12月2日，国务院国资委官网更新了一则组建信息，篇幅不长，语气平实，放在日常公告里并不扎眼。没有配发解读，也没有刻意强调分量。消息很短，但越是这种公告，越不能只看字面。国务院国资委公告称，经国务院批准，组建中国特种化工集团有限公司，由国务院国有资产监督管理委员会代表国务院履行出资人职责，列入国务院国有资产监督管理委员会履行出资人职责的企业名单。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "19:55",
      "impact": "neutral"
    },
    {
      "title": "中国证券业协会12月3日消息，11月26日，中国证券业协会风险管理专业委员会主任委员会议及全体会议在北京召开。会议深入学习贯彻党的二十届五中全会精神，传达关于下一步推进并表管理工作的建议，研究讨论2027年委员会重点工作。委员们一致认为，委员会应自觉担负使命责任，学习贯彻好党的二十届五中全会精神，把严的基调贯穿行业风险管理全过程，扎实做好防风险、强监管、促高质量发展各项工作。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "19:53",
      "impact": "neutral"
    },
    {
      "title": "12月3日，2026年新华指数博鳌生态伙伴大会在海南博鳌举办。会上新华指数研究院公布了一系列指数成果。其中，新华·中国（定西）中药材指数作为“区域品牌·丝路锁钥——焕彩陇原系列指数”成果之一在会上亮相，从产业质量、品牌影响和价格变化等维度，呈现定西中药材全产业链发展与健康消费场景拓展的最新进展。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "19:51",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 48,
    "label": "中性",
    "upDownRatio": "2,698/1,650",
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
