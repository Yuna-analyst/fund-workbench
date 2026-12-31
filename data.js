// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-31 17:48:41
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-31 17:48 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-31",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3610.97,
      "change": 27.4,
      "changePct": "+0.76%",
      "high": 3616.71,
      "low": 3577.32,
      "volume": 449202503.0,
      "amount": 604121510000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10497.77,
      "change": 173.59,
      "changePct": "+1.68%",
      "high": 10517.38,
      "low": 10301.85,
      "volume": 528115546.0,
      "amount": 705260470000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2227.2,
      "change": 31.86,
      "changePct": "+1.45%",
      "high": 2233.71,
      "low": 2186.64,
      "volume": 148849880.0,
      "amount": 310225270000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1238.45,
      "change": 20.54,
      "changePct": "+1.69%",
      "high": 1242.54,
      "low": 1209.69,
      "volume": 9089256.0,
      "amount": 70527880000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3985.8,
      "change": 35.28,
      "changePct": "+0.89%",
      "high": 3991.66,
      "low": 3943.57,
      "volume": 186943728.0,
      "amount": 384789920000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6444.33,
      "change": 132.94,
      "changePct": "+2.11%",
      "high": 6463.42,
      "low": 6293.53,
      "volume": 152006871.0,
      "amount": 229778050000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "2.30万亿",
      "label": "成交额",
      "rawAmount": 2304703100000.0,
      "change": ""
    },
    "upDown": {
      "val": "4,144/928",
      "label": "涨/跌家数",
      "rawUp": 4144,
      "rawDown": 928,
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
    "totalInflow": 14.69,
    "totalOutflow": 0,
    "netFlow": 14.69,
    "netFlowTrend": [
      2.94,
      5.88,
      8.81,
      11.75,
      14.69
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
      "inflow": 3.14,
      "pct": 1.09
    },
    {
      "name": "有色",
      "inflow": 2.32,
      "pct": 4.55
    },
    {
      "name": "半导体",
      "inflow": 2.2,
      "pct": 1.38
    },
    {
      "name": "创新药",
      "inflow": 1.22,
      "pct": 2.22
    },
    {
      "name": "5G",
      "inflow": 1.16,
      "pct": 1.93
    },
    {
      "name": "医药",
      "inflow": 1.14,
      "pct": 1.82
    },
    {
      "name": "医疗",
      "inflow": 1.08,
      "pct": 2.4
    },
    {
      "name": "芯片",
      "inflow": 1.06,
      "pct": 1.4
    },
    {
      "name": "军工",
      "inflow": 0.78,
      "pct": 2.96
    },
    {
      "name": "云计算",
      "inflow": 0.59,
      "pct": 7.35
    },
    {
      "name": "传媒",
      "inflow": 0.49,
      "pct": 2.64
    },
    {
      "name": "人工智能",
      "inflow": 0.45,
      "pct": 3.53
    },
    {
      "name": "光伏",
      "inflow": 0.34,
      "pct": 1.84
    },
    {
      "name": "新能源车",
      "inflow": 0.32,
      "pct": 1.78
    },
    {
      "name": "新能源",
      "inflow": 0.27,
      "pct": 1.91
    },
    {
      "name": "游戏",
      "inflow": 0.21,
      "pct": 2.83
    },
    {
      "name": "农业",
      "inflow": 0.1,
      "pct": 1.43
    },
    {
      "name": "计算机",
      "inflow": 0.09,
      "pct": 5.6
    },
    {
      "name": "电子",
      "inflow": 0.08,
      "pct": 1.96
    },
    {
      "name": "基建",
      "inflow": 0.01,
      "pct": 1.44
    }
  ],
  "sectors": [
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.49,
      "changePct": 7.35,
      "change": 0.102,
      "turnover": 1.98
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 1.037,
      "changePct": 5.6,
      "change": 0.055,
      "turnover": 0.31
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.355,
      "changePct": 4.55,
      "change": 0.059,
      "turnover": 7.72
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.763,
      "changePct": 3.53,
      "change": 0.026,
      "turnover": 1.51
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.973,
      "changePct": 2.96,
      "change": 0.028,
      "turnover": 2.59
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.907,
      "changePct": 2.83,
      "change": 0.025,
      "turnover": 0.69
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.738,
      "changePct": 2.64,
      "change": 0.019,
      "turnover": 1.64
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.342,
      "changePct": 2.4,
      "change": 0.008,
      "turnover": 3.61
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.784,
      "changePct": 2.22,
      "change": 0.017,
      "turnover": 4.08
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.571,
      "changePct": 1.96,
      "change": 0.011,
      "turnover": 0.28
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.582,
      "changePct": 1.93,
      "change": 0.011,
      "turnover": 3.86
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.813,
      "changePct": 1.91,
      "change": 0.034,
      "turnover": 0.91
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.61,
      "changePct": 1.84,
      "change": 0.011,
      "turnover": 1.13
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.392,
      "changePct": 1.82,
      "change": 0.007,
      "turnover": 3.79
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.255,
      "changePct": 1.78,
      "change": 0.022,
      "turnover": 1.05
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.983,
      "changePct": 1.44,
      "change": 0.014,
      "turnover": 0.05
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.711,
      "changePct": 1.43,
      "change": 0.01,
      "turnover": 0.32
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.795,
      "changePct": 1.4,
      "change": 0.011,
      "turnover": 3.55
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.735,
      "changePct": 1.38,
      "change": 0.01,
      "turnover": 7.35
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.372,
      "changePct": 1.09,
      "change": 0.004,
      "turnover": 10.46
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.385,
      "changePct": 0.95,
      "change": 0.013,
      "turnover": 0.62
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.196,
      "changePct": 0.93,
      "change": 0.011,
      "turnover": 2.36
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.462,
      "changePct": 0.87,
      "change": 0.004,
      "turnover": 7.33
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 0.975,
      "changePct": 0.52,
      "change": 0.005,
      "turnover": 0.57
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.48,
      "changePct": 0.21,
      "change": 0.001,
      "turnover": 4.0
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.553,
      "changePct": 0.18,
      "change": 0.001,
      "turnover": 0.18
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 0.959,
      "changePct": 0.1,
      "change": 0.001,
      "turnover": 0.76
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.924,
      "changePct": -1.7,
      "change": -0.016,
      "turnover": 13.32
    }
  ],
  "etfFlow": [
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.067,
      "changePct": 0.87,
      "amount": 206.29,
      "netFlow": 51.57
    },
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.311,
      "changePct": 1.63,
      "amount": 68.33,
      "netFlow": 17.08
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.491,
      "changePct": 2.06,
      "amount": 34.46,
      "netFlow": 8.62
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.189,
      "changePct": 0.92,
      "amount": 28.51,
      "netFlow": 7.13
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.949,
      "changePct": 0.82,
      "amount": 26.71,
      "netFlow": 6.68
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.893,
      "changePct": 0.59,
      "amount": 24.95,
      "netFlow": 6.24
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.735,
      "changePct": 1.38,
      "amount": 7.35,
      "netFlow": 1.84
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.462,
      "changePct": 0.87,
      "amount": 7.33,
      "netFlow": 1.83
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.392,
      "changePct": 1.82,
      "amount": 3.79,
      "netFlow": 0.95
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.813,
      "changePct": 1.91,
      "amount": 0.91,
      "netFlow": 0.23
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.067,
      "changePct": 0.87,
      "amount": 206.29,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.893,
      "changePct": 0.59,
      "amount": 24.95,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.491,
      "changePct": 2.06,
      "amount": 34.46,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.189,
      "changePct": 0.92,
      "amount": 28.51,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.949,
      "changePct": 0.82,
      "amount": 26.71,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "云计算",
      "turnover": 1.98,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.31,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 7.72,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "人工智能",
      "turnover": 1.51,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 2.59,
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
      "name": "传媒",
      "turnover": 1.64,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 3.61,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 4.08,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "电子",
      "turnover": 0.28,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "5G",
      "turnover": 3.86,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.91,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "光伏",
      "turnover": 1.13,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医药",
      "turnover": 3.79,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源车",
      "turnover": 1.05,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "基建",
      "turnover": 0.05,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "农业",
      "turnover": 0.32,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "芯片",
      "turnover": 3.55,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "半导体",
      "turnover": 7.35,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "通信",
      "turnover": 10.46,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    }
  ],
  "funds": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "nav": 4.0197,
      "ret1w": 3.98,
      "ret1m": -2.91,
      "ret3m": -0.24,
      "ret6m": -9.14,
      "ret1y": -23.57,
      "ret2y": -0.08,
      "ret3y": 69.77
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.072,
      "ret1w": 1.62,
      "ret1m": -2.01,
      "ret3m": -17.02,
      "ret6m": -35.72,
      "ret1y": -52.11,
      "ret2y": -36.43,
      "ret3y": -8.67
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 2.8769,
      "ret1w": -0.31,
      "ret1m": -5.36,
      "ret3m": -23.55,
      "ret6m": -49.01,
      "ret1y": -58.8,
      "ret2y": -21.36,
      "ret3y": 52.6
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.8045,
      "ret1w": -0.06,
      "ret1m": 0.61,
      "ret3m": 5.65,
      "ret6m": 15.41,
      "ret1y": 24.84,
      "ret2y": 1.02,
      "ret3y": 3.78
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.7072,
      "ret1w": 1.58,
      "ret1m": -3.14,
      "ret3m": -7.54,
      "ret6m": -14.58,
      "ret1y": -27.87,
      "ret2y": -37.83,
      "ret3y": -23.05
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.344,
      "ret1w": 2.28,
      "ret1m": -3.18,
      "ret3m": -4.41,
      "ret6m": -13.48,
      "ret1y": -15.24,
      "ret2y": -36.53,
      "ret3y": -1.11
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.3864,
      "ret1w": 0.65,
      "ret1m": 2.07,
      "ret3m": 0.52,
      "ret6m": 1.86,
      "ret1y": 6.93,
      "ret2y": -1.8,
      "ret3y": 33.16
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.654,
      "ret1w": 1.53,
      "ret1m": -0.54,
      "ret3m": 0.43,
      "ret6m": -12.81,
      "ret1y": -24.37,
      "ret2y": -10.98,
      "ret3y": 22.61
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.0945,
      "ret1w": 1.52,
      "ret1m": 0.75,
      "ret3m": -4.51,
      "ret6m": -15.46,
      "ret1y": -27.48,
      "ret2y": -14.32,
      "ret3y": 3.63
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.447,
      "ret1w": 1.45,
      "ret1m": -0.16,
      "ret3m": -6.17,
      "ret6m": -22.69,
      "ret1y": -45.33,
      "ret2y": 2.43,
      "ret3y": 101.23
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.251,
      "ret1w": 1.13,
      "ret1m": 2.29,
      "ret3m": 7.75,
      "ret6m": 13.83,
      "ret1y": 25.6,
      "ret2y": 3.99,
      "ret3y": -2.42
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.11,
      "ret1w": 2.98,
      "ret1m": -1.95,
      "ret3m": 0.52,
      "ret6m": -14.02,
      "ret1y": -5.0,
      "ret2y": -13.42,
      "ret3y": 1.34
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.2127,
      "ret1w": 0.63,
      "ret1m": -0.97,
      "ret3m": -13.88,
      "ret6m": -24.31,
      "ret1y": -53.74,
      "ret2y": -60.56,
      "ret3y": -37.85
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.934,
      "ret1w": 0.03,
      "ret1m": 0.66,
      "ret3m": 3.06,
      "ret6m": 2.62,
      "ret1y": 2.51,
      "ret2y": -3.04,
      "ret3y": 1.01
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.3883,
      "ret1w": 1.54,
      "ret1m": 0.22,
      "ret3m": -2.44,
      "ret6m": -14.56,
      "ret1y": -23.95,
      "ret2y": -13.3,
      "ret3y": 18.85
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.267,
      "ret1w": 1.79,
      "ret1m": -4.01,
      "ret3m": -16.91,
      "ret6m": -42.88,
      "ret1y": -64.52,
      "ret2y": -15.9,
      "ret3y": 36.25
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6598,
      "ret1w": 0.24,
      "ret1m": 0.2,
      "ret3m": 2.75,
      "ret6m": 0.75,
      "ret1y": 13.89,
      "ret2y": -0.86,
      "ret3y": 9.76
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.906,
      "ret1w": 3.07,
      "ret1m": 0.67,
      "ret3m": -2.48,
      "ret6m": -13.55,
      "ret1y": -8.94,
      "ret2y": -9.31,
      "ret3y": -10.65
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.5657,
      "ret1w": -0.26,
      "ret1m": 2.07,
      "ret3m": 6.52,
      "ret6m": 12.01,
      "ret1y": 19.07,
      "ret2y": 5.4,
      "ret3y": 18.38
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.164,
      "ret1w": 1.16,
      "ret1m": -0.26,
      "ret3m": -3.01,
      "ret6m": -10.19,
      "ret1y": -11.4,
      "ret2y": -3.38,
      "ret3y": 32.36
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9282,
      "ret1w": 1.05,
      "ret1m": -1.21,
      "ret3m": -7.0,
      "ret6m": -21.35,
      "ret1y": -38.16,
      "ret2y": -22.05,
      "ret3y": -0.3
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 0.9886,
      "ret1w": 1.03,
      "ret1m": -1.21,
      "ret3m": -6.98,
      "ret6m": -21.28,
      "ret1y": -38.04,
      "ret2y": -21.76,
      "ret3y": 0.48
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.03,
      "ret1w": 0.09,
      "ret1m": 0.5,
      "ret3m": 0.09,
      "ret6m": -3.49,
      "ret1y": -7.49,
      "ret2y": -4.29,
      "ret3y": -0.85
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0065,
      "ret1w": 0.09,
      "ret1m": 0.51,
      "ret3m": 0.14,
      "ret6m": -3.34,
      "ret1y": -7.22,
      "ret2y": -3.72,
      "ret3y": 0.35
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7178,
      "ret1w": -0.26,
      "ret1m": 1.43,
      "ret3m": 3.98,
      "ret6m": 2.5,
      "ret1y": -0.5,
      "ret2y": -10.79,
      "ret3y": 2.37
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7371,
      "ret1w": -0.27,
      "ret1m": 1.43,
      "ret3m": 4.01,
      "ret6m": 2.62,
      "ret1y": -0.26,
      "ret2y": -10.35,
      "ret3y": 3.38
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.8333,
      "ret1w": 0.88,
      "ret1m": -1.51,
      "ret3m": -13.55,
      "ret6m": -31.22,
      "ret1y": -48.4,
      "ret2y": -11.54,
      "ret3y": 61.3
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2427,
      "ret1w": 2.13,
      "ret1m": -0.17,
      "ret3m": -2.65,
      "ret6m": -8.98,
      "ret1y": -19.31,
      "ret2y": 1.04,
      "ret3y": 44.8
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.698,
      "ret1w": 2.39,
      "ret1m": 0.69,
      "ret3m": -1.11,
      "ret6m": -1.94,
      "ret1y": -17.35,
      "ret2y": -16.94,
      "ret3y": -1.33
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.8318,
      "ret1w": 2.99,
      "ret1m": 0.13,
      "ret3m": -2.98,
      "ret6m": -7.76,
      "ret1y": -26.22,
      "ret2y": 20.56,
      "ret3y": 83.52
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4322,
      "ret1w": 0.82,
      "ret1m": 0.21,
      "ret3m": -6.45,
      "ret6m": -12.99,
      "ret1y": -35.34,
      "ret2y": -8.8,
      "ret3y": 16.78
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4411,
      "ret1w": 0.82,
      "ret1m": 0.23,
      "ret3m": -6.41,
      "ret6m": -12.89,
      "ret1y": -35.2,
      "ret2y": -8.43,
      "ret3y": 17.72
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2674,
      "ret1w": 0.37,
      "ret1m": 1.11,
      "ret3m": -0.09,
      "ret6m": -0.03,
      "ret1y": 2.14,
      "ret2y": -1.73,
      "ret3y": -0.69
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0806,
      "ret1w": 0.2,
      "ret1m": 1.09,
      "ret3m": 2.63,
      "ret6m": -2.25,
      "ret1y": -3.97,
      "ret2y": -7.87,
      "ret3y": 4.12
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合A",
      "type": "混合型",
      "nav": 1.1675,
      "ret1w": 0.36,
      "ret1m": 0.28,
      "ret3m": -1.16,
      "ret6m": -11.55,
      "ret1y": -31.53,
      "ret2y": -21.26,
      "ret3y": -17.6
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.639,
      "ret1w": 0.21,
      "ret1m": 0.25,
      "ret3m": -6.75,
      "ret6m": -9.6,
      "ret1y": -9.57,
      "ret2y": -8.75,
      "ret3y": 24.16
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.057,
      "ret1w": 1.13,
      "ret1m": -0.68,
      "ret3m": -12.88,
      "ret6m": -34.53,
      "ret1y": -58.97,
      "ret2y": -14.47,
      "ret3y": 67.37
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.6344,
      "ret1w": -0.68,
      "ret1m": 1.74,
      "ret3m": 3.68,
      "ret6m": 7.62,
      "ret1y": 19.94,
      "ret2y": 11.33,
      "ret3y": 9.76
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.4832,
      "ret1w": 2.01,
      "ret1m": -0.45,
      "ret3m": -9.24,
      "ret6m": -16.47,
      "ret1y": -43.47,
      "ret2y": -23.99,
      "ret3y": -14.81
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 7.724,
      "ret1w": 0.0,
      "ret1m": -1.98,
      "ret3m": -19.68,
      "ret6m": -43.23,
      "ret1y": -58.79,
      "ret2y": -6.1,
      "ret3y": 68.65
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0392,
      "ret1w": -0.03,
      "ret1m": 0.13,
      "ret3m": -0.75,
      "ret6m": -2.05,
      "ret1y": -4.46,
      "ret2y": -1.93,
      "ret3y": 0.51
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.087,
      "ret1w": -0.03,
      "ret1m": 0.13,
      "ret3m": -0.73,
      "ret6m": -2.02,
      "ret1y": -4.37,
      "ret2y": -1.73,
      "ret3y": 1.11
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0684,
      "ret1w": -0.04,
      "ret1m": 0.03,
      "ret3m": 0.17,
      "ret6m": 0.23,
      "ret1y": 0.59,
      "ret2y": 1.42,
      "ret3y": 2.27
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1029,
      "ret1w": 0.0,
      "ret1m": 0.04,
      "ret3m": 0.14,
      "ret6m": 0.25,
      "ret1y": 0.58,
      "ret2y": 1.43,
      "ret3y": 3.46
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1131,
      "ret1w": 0.0,
      "ret1m": 0.04,
      "ret3m": 0.15,
      "ret6m": 0.3,
      "ret1y": 0.69,
      "ret2y": 1.64,
      "ret3y": 3.89
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0806,
      "ret1w": -0.02,
      "ret1m": 0.05,
      "ret3m": 0.22,
      "ret6m": 0.36,
      "ret1y": 0.69,
      "ret2y": 1.39,
      "ret3y": 2.08
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0962,
      "ret1w": -0.02,
      "ret1m": 0.05,
      "ret3m": 0.26,
      "ret6m": 0.44,
      "ret1y": 0.84,
      "ret2y": 1.71,
      "ret3y": 2.73
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 0.9993,
      "ret1w": 0.55,
      "ret1m": 0.52,
      "ret3m": -0.77,
      "ret6m": -4.98,
      "ret1y": -10.62,
      "ret2y": -2.14,
      "ret3y": 2.26
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1438,
      "ret1w": 0.58,
      "ret1m": 0.03,
      "ret3m": -1.29,
      "ret6m": -5.55,
      "ret1y": -10.85,
      "ret2y": -5.54,
      "ret3y": -3.49
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.007,
      "ret1w": 0.56,
      "ret1m": 0.54,
      "ret3m": -0.73,
      "ret6m": -4.88,
      "ret1y": -10.43,
      "ret2y": -1.74,
      "ret3y": 3.08
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0447,
      "ret1w": 0.02,
      "ret1m": 0.05,
      "ret3m": 0.11,
      "ret6m": 0.09,
      "ret1y": 0.51,
      "ret2y": 1.46,
      "ret3y": 3.04
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0931,
      "ret1w": 0.37,
      "ret1m": 0.24,
      "ret3m": -1.09,
      "ret6m": -5.62,
      "ret1y": -9.61,
      "ret2y": -8.3,
      "ret3y": -1.58
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.2024,
      "ret1w": 0.02,
      "ret1m": 0.29,
      "ret3m": 0.24,
      "ret6m": -0.19,
      "ret1y": -1.9,
      "ret2y": 0.29,
      "ret3y": 8.96
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1155,
      "ret1w": 0.19,
      "ret1m": -0.09,
      "ret3m": -0.44,
      "ret6m": -1.43,
      "ret1y": -4.84,
      "ret2y": -0.16,
      "ret3y": 5.67
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.187,
      "ret1w": 0.19,
      "ret1m": -0.08,
      "ret3m": -0.4,
      "ret6m": -1.34,
      "ret1y": -4.64,
      "ret2y": 0.24,
      "ret3y": 6.56
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.727,
      "ret1w": -1.2,
      "ret1m": -2.7,
      "ret3m": -1.6,
      "ret6m": -30.86,
      "ret1y": -39.34,
      "ret2y": 20.35,
      "ret3y": 68.32
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.8547,
      "ret1w": -0.44,
      "ret1m": -0.4,
      "ret3m": 0.76,
      "ret6m": -4.91,
      "ret1y": -2.0,
      "ret2y": 2.14,
      "ret3y": 22.87
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.6259,
      "ret1w": 1.03,
      "ret1m": 0.77,
      "ret3m": 1.6,
      "ret6m": -10.34,
      "ret1y": -24.14,
      "ret2y": -8.82,
      "ret3y": 16.73
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.1114,
      "ret1w": -1.09,
      "ret1m": -2.27,
      "ret3m": 1.87,
      "ret6m": -15.19,
      "ret1y": -13.33,
      "ret2y": 4.82,
      "ret3y": 29.79
    },
    {
      "code": "501300",
      "name": "海富通美元债(QDII)人民币",
      "type": "QDII",
      "nav": 0.9192,
      "ret1w": -0.04,
      "ret1m": -0.33,
      "ret3m": -0.56,
      "ret6m": 0.78,
      "ret1y": -2.68,
      "ret2y": -5.54,
      "ret3y": -3.06
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.1104,
      "ret1w": -0.72,
      "ret1m": -1.4,
      "ret3m": -1.78,
      "ret6m": -22.72,
      "ret1y": -32.53,
      "ret2y": 7.95,
      "ret3y": 39.63
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.226,
      "ret1w": -0.49,
      "ret1m": -0.33,
      "ret3m": -0.75,
      "ret6m": -6.85,
      "ret1y": -9.57,
      "ret2y": -5.1,
      "ret3y": 6.69
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.749,
      "ret1w": -0.13,
      "ret1m": -1.19,
      "ret3m": -1.32,
      "ret6m": -22.06,
      "ret1y": -24.04,
      "ret2y": -29.0,
      "ret3y": -15.84
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.0778,
      "ret1w": -0.77,
      "ret1m": 0.36,
      "ret3m": -3.95,
      "ret6m": -28.84,
      "ret1y": -35.77,
      "ret2y": 14.83,
      "ret3y": 77.38
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.4084,
      "ret1w": -0.75,
      "ret1m": 0.11,
      "ret3m": 0.11,
      "ret6m": -8.15,
      "ret1y": 2.65,
      "ret2y": 6.1,
      "ret3y": 48.0
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.485,
      "ret1w": -0.36,
      "ret1m": 0.23,
      "ret3m": -2.37,
      "ret6m": -14.37,
      "ret1y": -13.87,
      "ret2y": 2.99,
      "ret3y": 35.07
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1182,
      "ret1w": -0.28,
      "ret1m": 0.61,
      "ret3m": -2.73,
      "ret6m": -13.83,
      "ret1y": -15.8,
      "ret2y": -4.69,
      "ret3y": 16.48
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.304,
      "ret1w": -1.14,
      "ret1m": -0.91,
      "ret3m": 2.11,
      "ret6m": 7.41,
      "ret1y": -0.84,
      "ret2y": 6.89,
      "ret3y": -1.51
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.683,
      "ret1w": -0.65,
      "ret1m": -2.21,
      "ret3m": -3.0,
      "ret6m": -14.96,
      "ret1y": -13.51,
      "ret2y": -22.51,
      "ret3y": 20.21
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.1199,
      "ret1w": -0.73,
      "ret1m": -1.41,
      "ret3m": 0.15,
      "ret6m": -20.17,
      "ret1y": -32.06,
      "ret2y": 9.09,
      "ret3y": 29.35
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0172,
      "ret1w": -0.09,
      "ret1m": 0.02,
      "ret3m": 0.42,
      "ret6m": 0.72,
      "ret1y": 1.21,
      "ret2y": 2.77,
      "ret3y": 3.13
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0049,
      "ret1w": -0.09,
      "ret1m": 0.02,
      "ret3m": 0.44,
      "ret6m": 0.74,
      "ret1y": 1.22,
      "ret2y": 2.84,
      "ret3y": 3.29
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.181,
      "ret1w": 1.2,
      "ret1m": 0.85,
      "ret3m": -4.83,
      "ret6m": -12.0,
      "ret1y": -26.92,
      "ret2y": -16.48,
      "ret3y": -2.8
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.16,
      "ret1w": 1.41,
      "ret1m": 0.61,
      "ret3m": -5.64,
      "ret6m": -18.43,
      "ret1y": -32.81,
      "ret2y": -20.5,
      "ret3y": 3.5
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.422,
      "ret1w": 3.04,
      "ret1m": 3.43,
      "ret3m": 3.01,
      "ret6m": -9.17,
      "ret1y": -12.81,
      "ret2y": -12.95,
      "ret3y": 37.39
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数C",
      "type": "指数型",
      "nav": 1.8289,
      "ret1w": 0.79,
      "ret1m": 1.76,
      "ret3m": -2.13,
      "ret6m": -11.24,
      "ret1y": -20.21,
      "ret2y": -8.22,
      "ret3y": 6.98
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数A",
      "type": "指数型",
      "nav": 1.8838,
      "ret1w": 0.8,
      "ret1m": 1.77,
      "ret3m": -2.09,
      "ret6m": -11.15,
      "ret1y": -20.04,
      "ret2y": -7.85,
      "ret3y": 7.85
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.6825,
      "ret1w": 2.0,
      "ret1m": 0.57,
      "ret3m": -1.64,
      "ret6m": -12.53,
      "ret1y": -27.28,
      "ret2y": -12.37,
      "ret3y": 13.78
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5724,
      "ret1w": 0.85,
      "ret1m": 1.36,
      "ret3m": -2.96,
      "ret6m": -7.96,
      "ret1y": -18.43,
      "ret2y": -12.0,
      "ret3y": 4.06
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4336,
      "ret1w": 1.64,
      "ret1m": 0.6,
      "ret3m": -0.88,
      "ret6m": -7.04,
      "ret1y": -11.32,
      "ret2y": -6.1,
      "ret3y": 20.0
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4098,
      "ret1w": 1.34,
      "ret1m": 0.21,
      "ret3m": -10.24,
      "ret6m": -22.76,
      "ret1y": -42.52,
      "ret2y": -21.77,
      "ret3y": 2.82
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 2.024,
      "ret1w": 0.7,
      "ret1m": 2.24,
      "ret3m": -0.25,
      "ret6m": -1.7,
      "ret1y": -0.06,
      "ret2y": -8.2,
      "ret3y": 6.09
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4523,
      "ret1w": -0.29,
      "ret1m": -0.29,
      "ret3m": -0.39,
      "ret6m": -0.69,
      "ret1y": -0.53,
      "ret2y": 1.08,
      "ret3y": 28.51
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.2039,
      "ret1w": -0.74,
      "ret1m": -1.21,
      "ret3m": 1.45,
      "ret6m": -9.18,
      "ret1y": -9.66,
      "ret2y": 2.32,
      "ret3y": 17.37
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.1093,
      "ret1w": 0.98,
      "ret1m": 0.61,
      "ret3m": -6.55,
      "ret6m": -18.14,
      "ret1y": -33.41,
      "ret2y": -20.56,
      "ret3y": 1.28
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.927,
      "ret1w": 0.37,
      "ret1m": -1.62,
      "ret3m": -1.56,
      "ret6m": -18.3,
      "ret1y": -32.26,
      "ret2y": -17.53,
      "ret3y": 4.51
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9307,
      "ret1w": 0.37,
      "ret1m": -1.62,
      "ret3m": -1.53,
      "ret6m": -18.14,
      "ret1y": -32.02,
      "ret2y": -17.32,
      "ret3y": 4.23
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.1956,
      "ret1w": 0.29,
      "ret1m": -0.26,
      "ret3m": -2.4,
      "ret6m": -11.61,
      "ret1y": -27.1,
      "ret2y": -14.1,
      "ret3y": 4.36
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2246,
      "ret1w": 0.29,
      "ret1m": -0.25,
      "ret3m": -2.37,
      "ret6m": -11.52,
      "ret1y": -26.95,
      "ret2y": -13.75,
      "ret3y": 5.21
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.5513,
      "ret1w": -1.82,
      "ret1m": -3.6,
      "ret3m": -12.24,
      "ret6m": -19.25,
      "ret1y": -42.23,
      "ret2y": -19.63,
      "ret3y": 7.16
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1516,
      "ret1w": 0.13,
      "ret1m": 0.04,
      "ret3m": -0.04,
      "ret6m": -0.83,
      "ret1y": -1.6,
      "ret2y": -0.09,
      "ret3y": 3.28
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1724,
      "ret1w": 0.13,
      "ret1m": 0.04,
      "ret3m": -0.03,
      "ret6m": -0.75,
      "ret1y": -1.45,
      "ret2y": 0.21,
      "ret3y": 3.92
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0896,
      "ret1w": -0.03,
      "ret1m": 0.04,
      "ret3m": 0.19,
      "ret6m": 0.3,
      "ret1y": 0.75,
      "ret2y": 1.75,
      "ret3y": 2.91
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4118,
      "ret1w": 0.0,
      "ret1m": 0.05,
      "ret3m": 0.28,
      "ret6m": 0.12,
      "ret1y": 0.21,
      "ret2y": 0.53,
      "ret3y": 2.84
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.466,
      "ret1w": 0.0,
      "ret1m": 0.06,
      "ret3m": 0.31,
      "ret6m": 0.23,
      "ret1y": 0.41,
      "ret2y": 0.94,
      "ret3y": 3.67
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.7385,
      "ret1w": 0.96,
      "ret1m": -1.07,
      "ret3m": -7.55,
      "ret6m": -15.72,
      "ret1y": -23.12,
      "ret2y": -2.25,
      "ret3y": 22.27
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9189,
      "ret1w": 1.54,
      "ret1m": -0.93,
      "ret3m": -7.56,
      "ret6m": -21.4,
      "ret1y": -28.28,
      "ret2y": -20.04,
      "ret3y": -4.67
    }
  ],
  "fundHistories": {
    "671030": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 4.1401
      },
      {
        "date": "2026-12-25",
        "nav": 3.9928
      },
      {
        "date": "2026-12-28",
        "nav": 3.902
      },
      {
        "date": "2026-12-29",
        "nav": 3.9579
      },
      {
        "date": "2026-12-30",
        "nav": 3.8659
      },
      {
        "date": "2026-12-31",
        "nav": 4.0197
      }
    ],
    "580008": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 2.1146
      },
      {
        "date": "2026-12-25",
        "nav": 2.0576
      },
      {
        "date": "2026-12-28",
        "nav": 2.0305
      },
      {
        "date": "2026-12-29",
        "nav": 2.052
      },
      {
        "date": "2026-12-30",
        "nav": 2.0389
      },
      {
        "date": "2026-12-31",
        "nav": 2.072
      }
    ],
    "540010": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 3.0397
      },
      {
        "date": "2026-12-25",
        "nav": 2.8402
      },
      {
        "date": "2026-12-28",
        "nav": 2.9005
      },
      {
        "date": "2026-12-29",
        "nav": 2.9651
      },
      {
        "date": "2026-12-30",
        "nav": 2.8858
      },
      {
        "date": "2026-12-31",
        "nav": 2.8769
      }
    ],
    "540009": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 0.7996
      },
      {
        "date": "2026-12-25",
        "nav": 0.8026
      },
      {
        "date": "2026-12-28",
        "nav": 0.7958
      },
      {
        "date": "2026-12-29",
        "nav": 0.7976
      },
      {
        "date": "2026-12-30",
        "nav": 0.805
      },
      {
        "date": "2026-12-31",
        "nav": 0.8045
      }
    ],
    "540008": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.7626
      },
      {
        "date": "2026-12-25",
        "nav": 1.7399
      },
      {
        "date": "2026-12-28",
        "nav": 1.7547
      },
      {
        "date": "2026-12-29",
        "nav": 1.6776
      },
      {
        "date": "2026-12-30",
        "nav": 1.6807
      },
      {
        "date": "2026-12-31",
        "nav": 1.7072
      }
    ],
    "540007": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 2.4211
      },
      {
        "date": "2026-12-25",
        "nav": 2.3869
      },
      {
        "date": "2026-12-28",
        "nav": 2.391
      },
      {
        "date": "2026-12-29",
        "nav": 2.3221
      },
      {
        "date": "2026-12-30",
        "nav": 2.2917
      },
      {
        "date": "2026-12-31",
        "nav": 2.344
      }
    ],
    "540006": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 5.277
      },
      {
        "date": "2026-12-25",
        "nav": 5.2709
      },
      {
        "date": "2026-12-28",
        "nav": 5.2765
      },
      {
        "date": "2026-12-29",
        "nav": 5.2773
      },
      {
        "date": "2026-12-30",
        "nav": 5.3514
      },
      {
        "date": "2026-12-31",
        "nav": 5.3864
      }
    ],
    "519975": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.663
      },
      {
        "date": "2026-12-25",
        "nav": 1.633
      },
      {
        "date": "2026-12-28",
        "nav": 1.637
      },
      {
        "date": "2026-12-29",
        "nav": 1.638
      },
      {
        "date": "2026-12-30",
        "nav": 1.629
      },
      {
        "date": "2026-12-31",
        "nav": 1.654
      }
    ],
    "519965": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.0863
      },
      {
        "date": "2026-12-25",
        "nav": 1.0695
      },
      {
        "date": "2026-12-28",
        "nav": 1.0734
      },
      {
        "date": "2026-12-29",
        "nav": 1.0754
      },
      {
        "date": "2026-12-30",
        "nav": 1.0781
      },
      {
        "date": "2026-12-31",
        "nav": 1.0945
      }
    ],
    "519935": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 2.451
      },
      {
        "date": "2026-12-25",
        "nav": 2.408
      },
      {
        "date": "2026-12-28",
        "nav": 2.414
      },
      {
        "date": "2026-12-29",
        "nav": 2.423
      },
      {
        "date": "2026-12-30",
        "nav": 2.412
      },
      {
        "date": "2026-12-31",
        "nav": 2.447
      }
    ],
    "519714": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.223
      },
      {
        "date": "2026-12-25",
        "nav": 1.221
      },
      {
        "date": "2026-12-28",
        "nav": 1.214
      },
      {
        "date": "2026-12-29",
        "nav": 1.223
      },
      {
        "date": "2026-12-30",
        "nav": 1.237
      },
      {
        "date": "2026-12-31",
        "nav": 1.251
      }
    ],
    "519673": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 2.152
      },
      {
        "date": "2026-12-25",
        "nav": 2.098
      },
      {
        "date": "2026-12-28",
        "nav": 2.071
      },
      {
        "date": "2026-12-29",
        "nav": 2.088
      },
      {
        "date": "2026-12-30",
        "nav": 2.049
      },
      {
        "date": "2026-12-31",
        "nav": 2.11
      }
    ],
    "519606": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.2246
      },
      {
        "date": "2026-12-25",
        "nav": 1.1844
      },
      {
        "date": "2026-12-28",
        "nav": 1.1873
      },
      {
        "date": "2026-12-29",
        "nav": 1.1955
      },
      {
        "date": "2026-12-30",
        "nav": 1.2051
      },
      {
        "date": "2026-12-31",
        "nav": 1.2127
      }
    ],
    "519193": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.9213
      },
      {
        "date": "2026-12-25",
        "nav": 1.9213
      },
      {
        "date": "2026-12-28",
        "nav": 1.9127
      },
      {
        "date": "2026-12-29",
        "nav": 1.9174
      },
      {
        "date": "2026-12-30",
        "nav": 1.9334
      },
      {
        "date": "2026-12-31",
        "nav": 1.934
      }
    ],
    "501219": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.3853
      },
      {
        "date": "2026-12-25",
        "nav": 1.3634
      },
      {
        "date": "2026-12-28",
        "nav": 1.3657
      },
      {
        "date": "2026-12-29",
        "nav": 1.3713
      },
      {
        "date": "2026-12-30",
        "nav": 1.3673
      },
      {
        "date": "2026-12-31",
        "nav": 1.3883
      }
    ],
    "501201": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.3199
      },
      {
        "date": "2026-12-25",
        "nav": 1.256
      },
      {
        "date": "2026-12-28",
        "nav": 1.2577
      },
      {
        "date": "2026-12-29",
        "nav": 1.2723
      },
      {
        "date": "2026-12-30",
        "nav": 1.2447
      },
      {
        "date": "2026-12-31",
        "nav": 1.267
      }
    ],
    "450009": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 2.6545
      },
      {
        "date": "2026-12-25",
        "nav": 2.6502
      },
      {
        "date": "2026-12-28",
        "nav": 2.649
      },
      {
        "date": "2026-12-29",
        "nav": 2.6488
      },
      {
        "date": "2026-12-30",
        "nav": 2.6533
      },
      {
        "date": "2026-12-31",
        "nav": 2.6598
      }
    ],
    "399011": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 0.9
      },
      {
        "date": "2026-12-25",
        "nav": 0.883
      },
      {
        "date": "2026-12-28",
        "nav": 0.87
      },
      {
        "date": "2026-12-29",
        "nav": 0.876
      },
      {
        "date": "2026-12-30",
        "nav": 0.879
      },
      {
        "date": "2026-12-31",
        "nav": 0.906
      }
    ],
    "376510": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 2.5136
      },
      {
        "date": "2026-12-25",
        "nav": 2.5362
      },
      {
        "date": "2026-12-28",
        "nav": 2.5362
      },
      {
        "date": "2026-12-29",
        "nav": 2.5451
      },
      {
        "date": "2026-12-30",
        "nav": 2.5724
      },
      {
        "date": "2026-12-31",
        "nav": 2.5657
      }
    ],
    "360001": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.167
      },
      {
        "date": "2026-12-25",
        "nav": 1.1491
      },
      {
        "date": "2026-12-28",
        "nav": 1.1469
      },
      {
        "date": "2026-12-29",
        "nav": 1.1526
      },
      {
        "date": "2026-12-30",
        "nav": 1.1507
      },
      {
        "date": "2026-12-31",
        "nav": 1.164
      }
    ],
    "970185": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 0.9396
      },
      {
        "date": "2026-12-25",
        "nav": 0.9184
      },
      {
        "date": "2026-12-28",
        "nav": 0.915
      },
      {
        "date": "2026-12-29",
        "nav": 0.9198
      },
      {
        "date": "2026-12-30",
        "nav": 0.9186
      },
      {
        "date": "2026-12-31",
        "nav": 0.9282
      }
    ],
    "970184": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.0007
      },
      {
        "date": "2026-12-25",
        "nav": 0.9782
      },
      {
        "date": "2026-12-28",
        "nav": 0.9746
      },
      {
        "date": "2026-12-29",
        "nav": 0.9797
      },
      {
        "date": "2026-12-30",
        "nav": 0.9785
      },
      {
        "date": "2026-12-31",
        "nav": 0.9886
      }
    ],
    "970121": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.0249
      },
      {
        "date": "2026-12-25",
        "nav": 1.025
      },
      {
        "date": "2026-12-28",
        "nav": 1.0242
      },
      {
        "date": "2026-12-29",
        "nav": 1.023
      },
      {
        "date": "2026-12-30",
        "nav": 1.0291
      },
      {
        "date": "2026-12-31",
        "nav": 1.03
      }
    ],
    "970119": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.0014
      },
      {
        "date": "2026-12-25",
        "nav": 1.0015
      },
      {
        "date": "2026-12-28",
        "nav": 1.0008
      },
      {
        "date": "2026-12-29",
        "nav": 0.9997
      },
      {
        "date": "2026-12-30",
        "nav": 1.0056
      },
      {
        "date": "2026-12-31",
        "nav": 1.0065
      }
    ],
    "970069": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 0.7077
      },
      {
        "date": "2026-12-25",
        "nav": 0.7138
      },
      {
        "date": "2026-12-28",
        "nav": 0.7109
      },
      {
        "date": "2026-12-29",
        "nav": 0.7123
      },
      {
        "date": "2026-12-30",
        "nav": 0.7197
      },
      {
        "date": "2026-12-31",
        "nav": 0.7178
      }
    ],
    "970067": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 0.7267
      },
      {
        "date": "2026-12-25",
        "nav": 0.733
      },
      {
        "date": "2026-12-28",
        "nav": 0.7301
      },
      {
        "date": "2026-12-29",
        "nav": 0.7315
      },
      {
        "date": "2026-12-30",
        "nav": 0.7391
      },
      {
        "date": "2026-12-31",
        "nav": 0.7371
      }
    ],
    "959991": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.8614
      },
      {
        "date": "2026-12-25",
        "nav": 1.8139
      },
      {
        "date": "2026-12-28",
        "nav": 1.8168
      },
      {
        "date": "2026-12-29",
        "nav": 1.8334
      },
      {
        "date": "2026-12-30",
        "nav": 1.8173
      },
      {
        "date": "2026-12-31",
        "nav": 1.8333
      }
    ],
    "952099": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 2.2465
      },
      {
        "date": "2026-12-25",
        "nav": 2.2147
      },
      {
        "date": "2026-12-28",
        "nav": 2.1931
      },
      {
        "date": "2026-12-29",
        "nav": 2.1954
      },
      {
        "date": "2026-12-30",
        "nav": 2.1959
      },
      {
        "date": "2026-12-31",
        "nav": 2.2427
      }
    ],
    "952035": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 0.6932
      },
      {
        "date": "2026-12-25",
        "nav": 0.6854
      },
      {
        "date": "2026-12-28",
        "nav": 0.6797
      },
      {
        "date": "2026-12-29",
        "nav": 0.6827
      },
      {
        "date": "2026-12-30",
        "nav": 0.6817
      },
      {
        "date": "2026-12-31",
        "nav": 0.698
      }
    ],
    "952004": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 3.827
      },
      {
        "date": "2026-12-25",
        "nav": 3.7523
      },
      {
        "date": "2026-12-28",
        "nav": 3.7164
      },
      {
        "date": "2026-12-29",
        "nav": 3.7377
      },
      {
        "date": "2026-12-30",
        "nav": 3.7205
      },
      {
        "date": "2026-12-31",
        "nav": 3.8318
      }
    ],
    "881007": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 0.4313
      },
      {
        "date": "2026-12-25",
        "nav": 0.426
      },
      {
        "date": "2026-12-28",
        "nav": 0.4247
      },
      {
        "date": "2026-12-29",
        "nav": 0.4241
      },
      {
        "date": "2026-12-30",
        "nav": 0.4287
      },
      {
        "date": "2026-12-31",
        "nav": 0.4322
      }
    ],
    "880007": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 0.4401
      },
      {
        "date": "2026-12-25",
        "nav": 0.4347
      },
      {
        "date": "2026-12-28",
        "nav": 0.4334
      },
      {
        "date": "2026-12-29",
        "nav": 0.4328
      },
      {
        "date": "2026-12-30",
        "nav": 0.4375
      },
      {
        "date": "2026-12-31",
        "nav": 0.4411
      }
    ],
    "770001": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.2535
      },
      {
        "date": "2026-12-25",
        "nav": 1.2519
      },
      {
        "date": "2026-12-28",
        "nav": 1.2539
      },
      {
        "date": "2026-12-29",
        "nav": 1.2579
      },
      {
        "date": "2026-12-30",
        "nav": 1.2627
      },
      {
        "date": "2026-12-31",
        "nav": 1.2674
      }
    ],
    "762001": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.069
      },
      {
        "date": "2026-12-25",
        "nav": 1.0717
      },
      {
        "date": "2026-12-28",
        "nav": 1.0687
      },
      {
        "date": "2026-12-29",
        "nav": 1.0711
      },
      {
        "date": "2026-12-30",
        "nav": 1.0784
      },
      {
        "date": "2026-12-31",
        "nav": 1.0806
      }
    ],
    "750005": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.1642
      },
      {
        "date": "2026-12-25",
        "nav": 1.1634
      },
      {
        "date": "2026-12-28",
        "nav": 1.1617
      },
      {
        "date": "2026-12-29",
        "nav": 1.1573
      },
      {
        "date": "2026-12-30",
        "nav": 1.1633
      },
      {
        "date": "2026-12-31",
        "nav": 1.1675
      }
    ],
    "750001": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 2.6323
      },
      {
        "date": "2026-12-25",
        "nav": 2.6167
      },
      {
        "date": "2026-12-28",
        "nav": 2.6207
      },
      {
        "date": "2026-12-29",
        "nav": 2.6349
      },
      {
        "date": "2026-12-30",
        "nav": 2.6336
      },
      {
        "date": "2026-12-31",
        "nav": 2.639
      }
    ],
    "740001": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 2.071
      },
      {
        "date": "2026-12-25",
        "nav": 2.022
      },
      {
        "date": "2026-12-28",
        "nav": 2.022
      },
      {
        "date": "2026-12-29",
        "nav": 2.046
      },
      {
        "date": "2026-12-30",
        "nav": 2.034
      },
      {
        "date": "2026-12-31",
        "nav": 2.057
      }
    ],
    "730002": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 1.6064
      },
      {
        "date": "2026-12-25",
        "nav": 1.6151
      },
      {
        "date": "2026-12-28",
        "nav": 1.6229
      },
      {
        "date": "2026-12-29",
        "nav": 1.6264
      },
      {
        "date": "2026-12-30",
        "nav": 1.6456
      },
      {
        "date": "2026-12-31",
        "nav": 1.6344
      }
    ],
    "730001": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 0.4854
      },
      {
        "date": "2026-12-25",
        "nav": 0.4686
      },
      {
        "date": "2026-12-28",
        "nav": 0.4684
      },
      {
        "date": "2026-12-29",
        "nav": 0.481
      },
      {
        "date": "2026-12-30",
        "nav": 0.4737
      },
      {
        "date": "2026-12-31",
        "nav": 0.4832
      }
    ],
    "720001": [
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
      },
      {
        "date": "2026-12-24",
        "nav": 7.88
      },
      {
        "date": "2026-12-25",
        "nav": 7.623
      },
      {
        "date": "2026-12-28",
        "nav": 7.759
      },
      {
        "date": "2026-12-29",
        "nav": 7.899
      },
      {
        "date": "2026-12-30",
        "nav": 7.724
      },
      {
        "date": "2026-12-31",
        "nav": 7.724
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": 0.15,
      "nav": 4.0197,
      "price": 4.0197,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.1,
      "nav": 2.072,
      "price": 2.072,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": 0.27,
      "nav": 2.8769,
      "price": 2.8769,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": -0.03,
      "nav": 0.8045,
      "price": 0.8045,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": 0.16,
      "nav": 1.7072,
      "price": 1.7072,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": 0.16,
      "nav": 2.344,
      "price": 2.344,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": -0.1,
      "nav": 5.3864,
      "price": 5.3864,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": 0.03,
      "nav": 1.654,
      "price": 1.654,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": -0.04,
      "nav": 1.0945,
      "price": 1.0945,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 2.447,
      "price": 2.447,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.11,
      "nav": 1.251,
      "price": 1.251,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": 0.1,
      "nav": 2.11,
      "price": 2.11,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": 0.05,
      "nav": 1.2127,
      "price": 1.2127,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.03,
      "nav": 1.934,
      "price": 1.934,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": -0.01,
      "nav": 1.3883,
      "price": 1.3883,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": 0.2,
      "nav": 1.267,
      "price": 1.267,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.01,
      "nav": 2.6598,
      "price": 2.6598,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": -0.03,
      "nav": 0.906,
      "price": 0.906,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.1,
      "nav": 2.5657,
      "price": 2.5657,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 1.164,
      "price": 1.164,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 4.37,
      "sharpe": -2.98,
      "calmar": -2.98
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 3.01,
      "sharpe": -7.43,
      "calmar": -7.43
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 8.04,
      "sharpe": -5.68,
      "calmar": -5.68
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 0.92,
      "sharpe": 4.43,
      "calmar": 4.43
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 4.71,
      "sharpe": -3.42,
      "calmar": -3.42
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 4.77,
      "sharpe": -1.86,
      "calmar": -1.86
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 3.1,
      "sharpe": 0.98,
      "calmar": 0.98
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.81,
      "sharpe": -4.4,
      "calmar": -4.4
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 1.12,
      "sharpe": -4.78,
      "calmar": -4.78
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 0.24,
      "sharpe": -8.78,
      "calmar": -8.78
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 3.44,
      "sharpe": 3.51,
      "calmar": 3.51
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 2.92,
      "sharpe": -0.72,
      "calmar": -0.72
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 1.46,
      "sharpe": -9.0,
      "calmar": -9.0
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 0.99,
      "sharpe": 0.44,
      "calmar": 0.44
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 0.33,
      "sharpe": -4.59,
      "calmar": -4.59
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 6.01,
      "sharpe": -7.16,
      "calmar": -7.16
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.3,
      "sharpe": 2.67,
      "calmar": 2.67
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 1.01,
      "sharpe": -1.58,
      "calmar": -1.58
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 3.1,
      "sharpe": 2.7,
      "calmar": 2.7
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 0.39,
      "sharpe": -2.17,
      "calmar": -2.17
    }
  ],
  "news": [
    {
      "title": "重磅！金融法，全文来了",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:14",
      "impact": "neutral"
    },
    {
      "title": "消费在国民经济中具有重要的基础性作用，一头连着宏观经济大盘，一头连着千家万户的生活，是经济增长的“主引擎”。2026年以来，一系列政策接续落地、长效推进，在保障和改善民生中推动我国消费向发展型、改善型升级，消费结构加快重塑，消费活力持续释放。商品消费和服务消费并重周末，北京市民姚雅婷和朋友来到家附近的商圈，先在潮玩门店挑选了盲盒，接着打卡新近开业的烤肉店，饭后一同看电影。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:53",
      "impact": "neutral"
    },
    {
      "title": "12月31日，央行网站发文称，本次中国人民银行法修改，系统总结金融改革发展稳定实践经验，深刻把握新时代金融发展规律和中央银行使命任务，主要从以下方面完善中央银行制度：一是明确中央银行工作总体要求。践行金融工作的政治性、人民性，明确中国人民银行坚持党中央对金融工作的集中统一领导，贯彻落实党和国家路线方针政策、决策部署，统筹发展和安全。二是健全货币政策和宏观审慎政策双支柱调控框架。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:46",
      "impact": "neutral"
    },
    {
      "title": "宏观动态★国务院决定开展第三次全国污染源普查国务院办公厅日前印发《关于开展第三次全国污染源普查的通知》。根据通知，国务院决定于2027年开展第三次全国污染源普查。普查对象是中华人民共和国境内有污染源的单位和个体经营户。本次普查标准时点为2027年12月31日，时期资料为2027年度资料。2027年为普查准备阶段，2028年为全面普查阶段，2029年至2030年为总结发布阶段。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:41",
      "impact": "neutral"
    },
    {
      "title": "中国证监会有关部门负责人答记者问问：2026年12月，南京中院、深圳中院、沈阳中院先后就金通灵、美尚生态、锦州港三个证券虚假陈述责任纠纷特别代表人诉讼案件作出一审宣判。作为证券监管机构，如何评论？答：金通灵、美尚生态、锦州港等上市公司的证券虚假陈述行为，严重扰乱资本市场秩序，损害广大投资者合法权益，污染资本市场生态。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:41",
      "impact": "neutral"
    },
    {
      "title": "记者今天（31日）了解到，国家知识产权局印发《知识产权代理业务互联网营销行为规范指引》（以下简称《指引》）。《指引》是关于在互联网平台内发布知识产权代理业务营销信息行为的一般性指引，本身不具有强制性，平台经营者可以参考本指引优化完善相关审核管理制度，代理机构和代理从业人员也可以依据本指引加强内部管理、规范营销行为。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:40",
      "impact": "neutral"
    },
    {
      "title": "12月31日，国务院常务会议指出，要牢牢把握“两重”建设战略定位，加强与“十五五”规划重大工程和“六张网”建设统筹衔接，为推进中国式现代化夯实基础。要优化“两重”建设实施方式，强化部门间统筹协调，完善全链条管理，加快项目建设和资金拨付。要更好发挥“两重”建设带动作用，有效激发民间投资活力，在项目建设中积极吸纳就业、促进居民增收。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:35",
      "impact": "neutral"
    },
    {
      "title": "年终岁末，成都接力“上新”。12月30日，成都本土企业沃飞长空自主研制的AE200电动垂直起降航空器（eVTOL），完成全国首次人机协同智能驾驶开放空域飞行验证。12月29日，首届智能机器人应用技能大展年度盛典在成都举行，成都人形机器人创新中心的“雅鲁一号”“鸿鹄贰号”，以及越凡创新公司越凡路宝Pro等集中亮相。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:20",
      "impact": "neutral"
    },
    {
      "title": "原标题：中国证监会有关部门负责人答记者问问：2026年12月，南京中院、深圳中院、沈阳中院先后就金通灵、美尚生态、锦州港三个证券虚假陈述责任纠纷特别代表人诉讼案件作出一审宣判。作为证券监管机构，如何评论？答：金通灵、美尚生态、锦州港等上市公司的证券虚假陈述行为，严重扰乱资本市场秩序，损害广大投资者合法权益，污染资本市场生态。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:09",
      "impact": "neutral"
    },
    {
      "title": "12月30日晚，市场监管总局发布《外卖平台补贴行为规范十条》，直指外卖平台“拼补贴、拼价格、控流量”损害商家、骑手与消费者权益、挤压实体经济等问题，明确补贴须使用经营收入、自有资金，不得强制或变相强制商家参补、要求商家和骑手分摊成本，并至少提前7日公开规则。当晚，美团、淘宝闪购、京东外卖相继表态拥护、对照自查，推动行业转向拼品质、拼服务。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:05",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 54,
    "label": "中性",
    "upDownRatio": "4,144/928",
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
