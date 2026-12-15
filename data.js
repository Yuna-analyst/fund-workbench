// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-15 07:31:54
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-15 07:31 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-15",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3627.56,
      "change": -5.03,
      "changePct": "-0.14%",
      "high": 3642.43,
      "low": 3615.52,
      "volume": 442483357.0,
      "amount": 649506500000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10771.87,
      "change": 22.99,
      "changePct": "+0.21%",
      "high": 10816.48,
      "low": 10637.37,
      "volume": 504930709.0,
      "amount": 702039320000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2329.16,
      "change": 6.52,
      "changePct": "+0.28%",
      "high": 2339.42,
      "low": 2289.03,
      "volume": 138083642.0,
      "amount": 310105610000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1343.8,
      "change": 10.68,
      "changePct": "+0.80%",
      "high": 1355.27,
      "low": 1316.9,
      "volume": 10805629.0,
      "amount": 82276310000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3991.33,
      "change": -6.92,
      "changePct": "-0.17%",
      "high": 4002.57,
      "low": 3976.16,
      "volume": 144589158.0,
      "amount": 363857200000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6556.75,
      "change": 34.25,
      "changePct": "+0.53%",
      "high": 6600.91,
      "low": 6473.65,
      "volume": 132596170.0,
      "amount": 227371430000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "2.34万亿",
      "label": "成交额",
      "rawAmount": 2335156370000.0,
      "change": ""
    },
    "upDown": {
      "val": "3,201/1,399",
      "label": "涨/跌家数",
      "rawUp": 3201,
      "rawDown": 1399,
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
    "totalInflow": 14.16,
    "totalOutflow": 0,
    "netFlow": 14.16,
    "netFlowTrend": [
      2.83,
      5.66,
      8.5,
      11.33,
      14.16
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
      "inflow": 5.78,
      "pct": 0.74
    },
    {
      "name": "半导体",
      "inflow": 3.36,
      "pct": 1.76
    },
    {
      "name": "芯片",
      "inflow": 1.56,
      "pct": 1.62
    },
    {
      "name": "煤炭",
      "inflow": 1.45,
      "pct": 0.59
    },
    {
      "name": "5G",
      "inflow": 1.26,
      "pct": 0.8
    },
    {
      "name": "新能源车",
      "inflow": 0.26,
      "pct": 0.16
    },
    {
      "name": "新能源",
      "inflow": 0.2,
      "pct": 0.16
    },
    {
      "name": "人工智能",
      "inflow": 0.19,
      "pct": 0.52
    },
    {
      "name": "电子",
      "inflow": 0.1,
      "pct": 0.82
    },
    {
      "name": "家电",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "计算机",
      "inflow": -0.04,
      "pct": -0.3
    },
    {
      "name": "农业",
      "inflow": -0.1,
      "pct": -0.68
    },
    {
      "name": "钢铁",
      "inflow": -0.2,
      "pct": -0.49
    },
    {
      "name": "光伏",
      "inflow": -0.31,
      "pct": -0.76
    },
    {
      "name": "军工",
      "inflow": -0.44,
      "pct": -0.62
    },
    {
      "name": "医疗",
      "inflow": -0.62,
      "pct": -0.59
    },
    {
      "name": "创新药",
      "inflow": -0.68,
      "pct": -0.75
    },
    {
      "name": "有色",
      "inflow": -0.69,
      "pct": -0.23
    },
    {
      "name": "券商",
      "inflow": -1.09,
      "pct": -0.22
    },
    {
      "name": "银行",
      "inflow": -2.13,
      "pct": -0.45
    }
  ],
  "sectors": [
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.808,
      "changePct": 1.76,
      "change": 0.014,
      "turnover": 11.2
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.877,
      "changePct": 1.62,
      "change": 0.014,
      "turnover": 5.21
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.615,
      "changePct": 0.82,
      "change": 0.005,
      "turnover": 0.35
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.628,
      "changePct": 0.8,
      "change": 0.005,
      "turnover": 4.19
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.409,
      "changePct": 0.74,
      "change": 0.003,
      "turnover": 19.28
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.2,
      "changePct": 0.59,
      "change": 0.007,
      "turnover": 4.84
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.775,
      "changePct": 0.52,
      "change": 0.004,
      "turnover": 0.64
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.845,
      "changePct": 0.16,
      "change": 0.003,
      "turnover": 0.68
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.239,
      "changePct": 0.16,
      "change": 0.002,
      "turnover": 0.88
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.441,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 0.56
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.462,
      "changePct": -0.22,
      "change": -0.001,
      "turnover": 3.65
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.325,
      "changePct": -0.23,
      "change": -0.003,
      "turnover": 2.29
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 0.985,
      "changePct": -0.3,
      "change": -0.003,
      "turnover": 0.14
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.892,
      "changePct": -0.45,
      "change": -0.004,
      "turnover": 7.1
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.025,
      "changePct": -0.49,
      "change": -0.005,
      "turnover": 0.68
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.335,
      "changePct": -0.59,
      "change": -0.002,
      "turnover": 2.08
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.955,
      "changePct": -0.62,
      "change": -0.006,
      "turnover": 1.48
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.73,
      "changePct": -0.68,
      "change": -0.005,
      "turnover": 0.33
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.789,
      "changePct": -0.75,
      "change": -0.006,
      "turnover": 2.27
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.651,
      "changePct": -0.76,
      "change": -0.005,
      "turnover": 1.04
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.967,
      "changePct": -0.82,
      "change": -0.008,
      "turnover": 0.03
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.557,
      "changePct": -0.89,
      "change": -0.005,
      "turnover": 0.3
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.385,
      "changePct": -1.03,
      "change": -0.004,
      "turnover": 2.47
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.752,
      "changePct": -1.05,
      "change": -0.008,
      "turnover": 1.06
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.386,
      "changePct": -1.07,
      "change": -0.015,
      "turnover": 0.61
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.076,
      "changePct": -1.1,
      "change": -0.012,
      "turnover": 0.67
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.476,
      "changePct": -1.65,
      "change": -0.008,
      "turnover": 8.24
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.915,
      "changePct": -2.03,
      "change": -0.019,
      "turnover": 0.61
    }
  ],
  "etfFlow": [
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.42,
      "changePct": 0.64,
      "amount": 74.71,
      "netFlow": 18.68
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.6,
      "changePct": 0.53,
      "amount": 30.15,
      "netFlow": 7.54
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.808,
      "changePct": 1.76,
      "amount": 11.2,
      "netFlow": 2.8
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.845,
      "changePct": 0.16,
      "amount": 0.68,
      "netFlow": 0.17
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.385,
      "changePct": -1.03,
      "amount": 2.47,
      "netFlow": -0.62
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.462,
      "changePct": -0.22,
      "amount": 3.65,
      "netFlow": -0.91
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.242,
      "changePct": -0.12,
      "amount": 6.01,
      "netFlow": -1.5
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.951,
      "changePct": -0.18,
      "amount": 8.0,
      "netFlow": -2.0
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.846,
      "changePct": -0.63,
      "amount": 11.8,
      "netFlow": -2.95
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.065,
      "changePct": -0.12,
      "amount": 36.45,
      "netFlow": -9.11
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.065,
      "changePct": -0.12,
      "amount": 36.45,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.846,
      "changePct": -0.63,
      "amount": 11.8,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.6,
      "changePct": 0.53,
      "amount": 30.15,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.242,
      "changePct": -0.12,
      "amount": 6.01,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.951,
      "changePct": -0.18,
      "amount": 8.0,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "半导体",
      "turnover": 11.2,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "芯片",
      "turnover": 5.21,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "电子",
      "turnover": 0.35,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "5G",
      "turnover": 4.19,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "通信",
      "turnover": 19.28,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "煤炭",
      "turnover": 4.84,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "人工智能",
      "turnover": 0.64,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.68,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源车",
      "turnover": 0.88,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "家电",
      "turnover": 0.56,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 3.65,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 2.29,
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
    },
    {
      "name": "银行",
      "turnover": 7.1,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.68,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 2.08,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 1.48,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "农业",
      "turnover": 0.33,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 2.27,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "光伏",
      "turnover": 1.04,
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
      "nav": 3.9328,
      "ret1w": -0.23,
      "ret1m": 5.37,
      "ret3m": -0.24,
      "ret6m": -12.5,
      "ret1y": -17.74,
      "ret2y": 1.45,
      "ret3y": 63.8
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.6591,
      "ret1w": 0.4,
      "ret1m": -0.11,
      "ret3m": -3.17,
      "ret6m": -34.62,
      "ret1y": -44.9,
      "ret2y": -32.78,
      "ret3y": -2.71
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.3253,
      "ret1w": 0.82,
      "ret1m": 0.82,
      "ret3m": 1.21,
      "ret6m": -41.82,
      "ret1y": -42.59,
      "ret2y": -8.19,
      "ret3y": 67.13
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.8192,
      "ret1w": 0.11,
      "ret1m": 1.98,
      "ret3m": 6.64,
      "ret6m": 16.89,
      "ret1y": 20.52,
      "ret2y": 4.05,
      "ret3y": 5.83
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.8219,
      "ret1w": 2.61,
      "ret1m": 4.26,
      "ret3m": -6.29,
      "ret6m": -7.84,
      "ret1y": -25.66,
      "ret2y": -31.47,
      "ret3y": -25.7
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.5315,
      "ret1w": 1.58,
      "ret1m": 6.47,
      "ret3m": -3.61,
      "ret6m": -5.16,
      "ret1y": -14.44,
      "ret2y": -26.9,
      "ret3y": 0.58
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.2838,
      "ret1w": 0.75,
      "ret1m": 1.95,
      "ret3m": 0.41,
      "ret6m": -2.45,
      "ret1y": -2.14,
      "ret2y": -0.08,
      "ret3y": 26.76
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.646,
      "ret1w": 1.35,
      "ret1m": 4.24,
      "ret3m": 0.18,
      "ret6m": -12.07,
      "ret1y": -18.8,
      "ret2y": -8.25,
      "ret3y": 19.8
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1096,
      "ret1w": 0.39,
      "ret1m": 1.44,
      "ret3m": 0.31,
      "ret6m": -15.47,
      "ret1y": -19.83,
      "ret2y": -11.23,
      "ret3y": 5.59
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.449,
      "ret1w": 0.66,
      "ret1m": 0.33,
      "ret3m": -3.89,
      "ret6m": -25.2,
      "ret1y": -28.22,
      "ret2y": 4.12,
      "ret3y": 97.98
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.242,
      "ret1w": 0.65,
      "ret1m": 1.64,
      "ret3m": 7.16,
      "ret6m": 13.53,
      "ret1y": 17.17,
      "ret2y": 1.72,
      "ret3y": -5.48
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.136,
      "ret1w": 0.66,
      "ret1m": 4.6,
      "ret3m": -4.0,
      "ret6m": -7.49,
      "ret1y": -4.0,
      "ret2y": -12.99,
      "ret3y": -4.43
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.3135,
      "ret1w": -2.01,
      "ret1m": -0.24,
      "ret3m": 6.98,
      "ret6m": -18.95,
      "ret1y": -53.63,
      "ret2y": -56.44,
      "ret3y": -33.57
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9681,
      "ret1w": 0.5,
      "ret1m": 1.78,
      "ret3m": 3.37,
      "ret6m": 2.89,
      "ret1y": 8.04,
      "ret2y": 0.44,
      "ret3y": 0.52
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.4148,
      "ret1w": 0.72,
      "ret1m": 2.63,
      "ret3m": 0.4,
      "ret6m": -13.38,
      "ret1y": -17.97,
      "ret2y": -8.25,
      "ret3y": 15.92
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.391,
      "ret1w": -0.22,
      "ret1m": -0.14,
      "ret3m": -1.7,
      "ret6m": -39.89,
      "ret1y": -51.15,
      "ret2y": -10.08,
      "ret3y": 34.27
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6487,
      "ret1w": 0.39,
      "ret1m": 2.24,
      "ret3m": 3.21,
      "ret6m": 4.08,
      "ret1y": 2.0,
      "ret2y": 0.93,
      "ret3y": 5.81
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.9,
      "ret1w": -0.44,
      "ret1m": -0.11,
      "ret3m": -2.17,
      "ret6m": -10.0,
      "ret1y": 2.86,
      "ret2y": -13.96,
      "ret3y": -17.05
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.5325,
      "ret1w": 0.52,
      "ret1m": 1.32,
      "ret3m": 5.55,
      "ret6m": 9.1,
      "ret1y": 10.04,
      "ret2y": 7.17,
      "ret3y": 16.21
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1856,
      "ret1w": 0.16,
      "ret1m": 2.18,
      "ret3m": -0.65,
      "ret6m": -9.26,
      "ret1y": -6.44,
      "ret2y": 0.35,
      "ret3y": 28.59
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9668,
      "ret1w": -0.02,
      "ret1m": 1.12,
      "ret3m": 1.59,
      "ret6m": -21.74,
      "ret1y": -28.89,
      "ret2y": -17.4,
      "ret3y": 3.73
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0296,
      "ret1w": -0.02,
      "ret1m": 1.13,
      "ret3m": 1.62,
      "ret6m": -21.66,
      "ret1y": -28.75,
      "ret2y": -17.08,
      "ret3y": 4.56
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0297,
      "ret1w": -0.02,
      "ret1m": 0.24,
      "ret3m": -1.0,
      "ret6m": -4.77,
      "ret1y": -6.94,
      "ret2y": -4.52,
      "ret3y": -0.2
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.006,
      "ret1w": 0.0,
      "ret1m": 0.26,
      "ret3m": -0.95,
      "ret6m": -4.63,
      "ret1y": -6.65,
      "ret2y": -3.94,
      "ret3y": 1.0
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7212,
      "ret1w": 0.74,
      "ret1m": 1.25,
      "ret3m": 1.81,
      "ret6m": 2.44,
      "ret1y": -1.77,
      "ret2y": -9.77,
      "ret3y": 1.48
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7405,
      "ret1w": 0.75,
      "ret1m": 1.26,
      "ret3m": 1.86,
      "ret6m": 2.56,
      "ret1y": -1.53,
      "ret2y": -9.32,
      "ret3y": 2.49
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.9417,
      "ret1w": -0.04,
      "ret1m": 0.2,
      "ret3m": -1.05,
      "ret6m": -30.84,
      "ret1y": -36.36,
      "ret2y": -2.7,
      "ret3y": 68.37
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2602,
      "ret1w": 0.61,
      "ret1m": 1.81,
      "ret3m": -2.17,
      "ret6m": -6.5,
      "ret1y": -9.85,
      "ret2y": 3.99,
      "ret3y": 44.02
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.687,
      "ret1w": 0.48,
      "ret1m": 2.14,
      "ret3m": -3.48,
      "ret6m": -3.13,
      "ret1y": -14.75,
      "ret2y": -16.41,
      "ret3y": -4.72
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.7724,
      "ret1w": 0.09,
      "ret1m": 0.83,
      "ret3m": -4.57,
      "ret6m": -4.92,
      "ret1y": -11.15,
      "ret2y": 20.57,
      "ret3y": 79.63
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4418,
      "ret1w": -0.83,
      "ret1m": -1.41,
      "ret3m": -2.28,
      "ret6m": -11.59,
      "ret1y": -18.8,
      "ret2y": -4.66,
      "ret3y": 19.41
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4507,
      "ret1w": -0.84,
      "ret1m": -1.4,
      "ret3m": -2.28,
      "ret6m": -11.51,
      "ret1y": -18.65,
      "ret2y": -4.31,
      "ret3y": 20.35
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2596,
      "ret1w": 0.21,
      "ret1m": 0.27,
      "ret3m": 0.25,
      "ret6m": -1.82,
      "ret1y": -1.43,
      "ret2y": -2.24,
      "ret3y": -0.73
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0876,
      "ret1w": 0.39,
      "ret1m": 2.2,
      "ret3m": 3.1,
      "ret6m": -2.1,
      "ret1y": -0.66,
      "ret2y": -7.68,
      "ret3y": 3.76
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合A",
      "type": "混合型",
      "nav": 1.1714,
      "ret1w": 0.65,
      "ret1m": 1.04,
      "ret3m": 0.49,
      "ret6m": -15.08,
      "ret1y": -25.1,
      "ret2y": -22.54,
      "ret3y": -18.52
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.6938,
      "ret1w": 0.52,
      "ret1m": 0.41,
      "ret3m": 0.04,
      "ret6m": -9.85,
      "ret1y": -12.81,
      "ret2y": -4.31,
      "ret3y": 22.87
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.161,
      "ret1w": -0.18,
      "ret1m": 0.14,
      "ret3m": -2.0,
      "ret6m": -33.53,
      "ret1y": -46.54,
      "ret2y": -9.13,
      "ret3y": 74.84
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.6026,
      "ret1w": 0.53,
      "ret1m": 0.53,
      "ret3m": 1.77,
      "ret6m": 4.96,
      "ret1y": 7.88,
      "ret2y": 9.66,
      "ret3y": 7.58
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.5018,
      "ret1w": 0.32,
      "ret1m": 4.96,
      "ret3m": -9.0,
      "ret6m": -17.24,
      "ret1y": -34.57,
      "ret2y": -11.12,
      "ret3y": -19.14
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 8.528,
      "ret1w": -0.36,
      "ret1m": -1.06,
      "ret3m": -3.35,
      "ret6m": -41.9,
      "ret1y": -45.81,
      "ret2y": 4.38,
      "ret3y": 94.35
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.043,
      "ret1w": -0.02,
      "ret1m": 0.03,
      "ret3m": -0.58,
      "ret6m": -2.12,
      "ret1y": -3.05,
      "ret2y": -1.29,
      "ret3y": 0.93
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.0908,
      "ret1w": -0.02,
      "ret1m": 0.03,
      "ret3m": -0.57,
      "ret6m": -2.1,
      "ret1y": -2.97,
      "ret2y": -1.09,
      "ret3y": 1.54
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0687,
      "ret1w": 0.02,
      "ret1m": 0.07,
      "ret3m": 0.19,
      "ret6m": 0.37,
      "ret1y": 0.69,
      "ret2y": 1.58,
      "ret3y": 2.45
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.103,
      "ret1w": 0.01,
      "ret1m": 0.05,
      "ret3m": 0.13,
      "ret6m": 0.34,
      "ret1y": 0.69,
      "ret2y": 1.54,
      "ret3y": 3.61
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.113,
      "ret1w": 0.01,
      "ret1m": 0.04,
      "ret3m": 0.13,
      "ret6m": 0.39,
      "ret1y": 0.79,
      "ret2y": 1.74,
      "ret3y": 4.03
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0805,
      "ret1w": 0.02,
      "ret1m": 0.1,
      "ret3m": 0.25,
      "ret6m": 0.39,
      "ret1y": 0.76,
      "ret2y": 1.58,
      "ret3y": 2.26
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0959,
      "ret1w": 0.02,
      "ret1m": 0.11,
      "ret3m": 0.27,
      "ret6m": 0.47,
      "ret1y": 0.9,
      "ret2y": 1.9,
      "ret3y": 2.91
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 1.0008,
      "ret1w": 0.16,
      "ret1m": 0.42,
      "ret3m": -0.1,
      "ret6m": -5.49,
      "ret1y": -7.24,
      "ret2y": -1.32,
      "ret3y": 2.98
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1513,
      "ret1w": 0.19,
      "ret1m": 0.96,
      "ret3m": -0.4,
      "ret6m": -5.08,
      "ret1y": -7.18,
      "ret2y": -3.46,
      "ret3y": -2.32
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0083,
      "ret1w": 0.17,
      "ret1m": 0.44,
      "ret3m": -0.06,
      "ret6m": -5.39,
      "ret1y": -7.05,
      "ret2y": -0.92,
      "ret3y": 3.83
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.045,
      "ret1w": 0.02,
      "ret1m": 0.08,
      "ret3m": 0.06,
      "ret6m": 0.22,
      "ret1y": 0.62,
      "ret2y": 1.59,
      "ret3y": 3.2
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0948,
      "ret1w": 0.05,
      "ret1m": 0.31,
      "ret3m": 0.08,
      "ret6m": -6.04,
      "ret1y": -8.93,
      "ret2y": -7.28,
      "ret3y": -1.59
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.2029,
      "ret1w": 0.04,
      "ret1m": 0.27,
      "ret3m": 0.12,
      "ret6m": -0.64,
      "ret1y": -1.62,
      "ret2y": 0.86,
      "ret3y": 8.7
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1194,
      "ret1w": 0.08,
      "ret1m": 0.28,
      "ret3m": 0.21,
      "ret6m": -1.37,
      "ret1y": -2.5,
      "ret2y": 0.55,
      "ret3y": 6.11
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.191,
      "ret1w": 0.08,
      "ret1m": 0.29,
      "ret3m": 0.24,
      "ret6m": -1.28,
      "ret1y": -2.3,
      "ret2y": 0.96,
      "ret3y": 7.0
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.691,
      "ret1w": 0.48,
      "ret1m": -5.11,
      "ret3m": -13.5,
      "ret6m": -30.01,
      "ret1y": -34.3,
      "ret2y": 15.74,
      "ret3y": 67.09
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.7523,
      "ret1w": 0.11,
      "ret1m": -2.37,
      "ret3m": -6.1,
      "ret6m": -7.62,
      "ret1y": -5.13,
      "ret2y": -1.56,
      "ret3y": 16.37
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.6029,
      "ret1w": -0.14,
      "ret1m": 1.78,
      "ret3m": -3.02,
      "ret6m": -10.94,
      "ret1y": -20.08,
      "ret2y": -9.87,
      "ret3y": 13.66
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.0139,
      "ret1w": 1.05,
      "ret1m": -3.28,
      "ret3m": -9.59,
      "ret6m": -14.98,
      "ret1y": -12.81,
      "ret2y": -3.05,
      "ret3y": 17.31
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.9274,
      "ret1w": 0.13,
      "ret1m": 0.57,
      "ret3m": 0.48,
      "ret6m": -0.02,
      "ret1y": -1.75,
      "ret2y": -4.81,
      "ret3y": -2.85
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.0621,
      "ret1w": 0.95,
      "ret1m": -2.5,
      "ret3m": -11.04,
      "ret6m": -22.64,
      "ret1y": -27.5,
      "ret2y": 4.2,
      "ret3y": 36.46
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.125,
      "ret1w": -0.43,
      "ret1m": -2.76,
      "ret3m": -7.39,
      "ret6m": -9.99,
      "ret1y": -9.46,
      "ret2y": -7.78,
      "ret3y": 1.78
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.751,
      "ret1w": -3.1,
      "ret1m": 0.0,
      "ret3m": -5.06,
      "ret6m": -18.9,
      "ret1y": -14.76,
      "ret2y": -31.42,
      "ret3y": -21.2
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.0608,
      "ret1w": -3.16,
      "ret1m": -5.03,
      "ret3m": -13.73,
      "ret6m": -28.16,
      "ret1y": -30.76,
      "ret2y": 16.69,
      "ret3y": 74.23
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.3753,
      "ret1w": -2.81,
      "ret1m": -4.78,
      "ret3m": -8.32,
      "ret6m": -15.17,
      "ret1y": -5.98,
      "ret2y": 4.62,
      "ret3y": 33.69
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4558,
      "ret1w": -1.86,
      "ret1m": -2.77,
      "ret3m": -7.98,
      "ret6m": -17.39,
      "ret1y": -12.97,
      "ret2y": 2.1,
      "ret3y": 28.88
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1036,
      "ret1w": -2.76,
      "ret1m": -3.31,
      "ret3m": -8.19,
      "ret6m": -16.13,
      "ret1y": -15.29,
      "ret2y": -4.66,
      "ret3y": 12.17
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.274,
      "ret1w": 0.39,
      "ret1m": -1.7,
      "ret3m": -2.45,
      "ret6m": -0.23,
      "ret1y": -4.07,
      "ret2y": 4.68,
      "ret3y": -8.2
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.771,
      "ret1w": 0.06,
      "ret1m": -1.39,
      "ret3m": -6.79,
      "ret6m": -14.98,
      "ret1y": -11.67,
      "ret2y": -17.36,
      "ret3y": 21.45
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 4.9755,
      "ret1w": 0.73,
      "ret1m": -1.54,
      "ret3m": -8.97,
      "ret6m": -21.04,
      "ret1y": -24.64,
      "ret2y": 4.52,
      "ret3y": 23.02
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.016,
      "ret1w": 0.07,
      "ret1m": 0.19,
      "ret3m": 0.35,
      "ret6m": 0.77,
      "ret1y": 1.33,
      "ret2y": 2.76,
      "ret3y": 3.36
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0037,
      "ret1w": 0.07,
      "ret1m": 0.2,
      "ret3m": 0.35,
      "ret6m": 0.81,
      "ret1y": 1.34,
      "ret2y": 2.83,
      "ret3y": 3.53
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.199,
      "ret1w": 0.5,
      "ret1m": 0.5,
      "ret3m": -0.5,
      "ret6m": -13.05,
      "ret1y": -21.01,
      "ret2y": -15.27,
      "ret3y": -1.4
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.206,
      "ret1w": 0.5,
      "ret1m": 1.1,
      "ret3m": -1.82,
      "ret6m": -19.66,
      "ret1y": -25.65,
      "ret2y": -17.59,
      "ret3y": 3.67
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3827,
      "ret1w": 0.44,
      "ret1m": 1.68,
      "ret3m": -1.75,
      "ret6m": -16.19,
      "ret1y": -18.63,
      "ret2y": -9.76,
      "ret3y": 30.08
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数C",
      "type": "指数型",
      "nav": 1.8191,
      "ret1w": 0.28,
      "ret1m": -0.01,
      "ret3m": -0.7,
      "ret6m": -13.45,
      "ret1y": -16.01,
      "ret2y": -7.05,
      "ret3y": 6.69
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数A",
      "type": "指数型",
      "nav": 1.8733,
      "ret1w": 0.28,
      "ret1m": 0.0,
      "ret3m": -0.66,
      "ret6m": -13.36,
      "ret1y": -15.84,
      "ret2y": -6.67,
      "ret3y": 7.55
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.7003,
      "ret1w": 0.5,
      "ret1m": 2.63,
      "ret3m": 0.93,
      "ret6m": -13.08,
      "ret1y": -18.49,
      "ret2y": -7.97,
      "ret3y": 10.19
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.576,
      "ret1w": 0.18,
      "ret1m": 0.05,
      "ret3m": -0.48,
      "ret6m": -10.06,
      "ret1y": -14.78,
      "ret2y": -10.81,
      "ret3y": 4.38
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.451,
      "ret1w": 0.63,
      "ret1m": 2.57,
      "ret3m": 1.06,
      "ret6m": -6.83,
      "ret1y": -9.49,
      "ret2y": -1.28,
      "ret3y": 20.41
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4593,
      "ret1w": 0.2,
      "ret1m": -0.13,
      "ret3m": -2.37,
      "ret6m": -23.13,
      "ret1y": -31.42,
      "ret2y": -18.94,
      "ret3y": 6.88
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.9918,
      "ret1w": 0.27,
      "ret1m": -0.47,
      "ret3m": -0.22,
      "ret6m": -6.46,
      "ret1y": -5.62,
      "ret2y": -9.42,
      "ret3y": 5.71
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.455,
      "ret1w": -1.53,
      "ret1m": -1.74,
      "ret3m": -3.05,
      "ret6m": -3.31,
      "ret1y": 0.57,
      "ret2y": 3.69,
      "ret3y": 24.55
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.0763,
      "ret1w": 1.23,
      "ret1m": -2.06,
      "ret3m": -6.78,
      "ret6m": -10.39,
      "ret1y": -10.91,
      "ret2y": -2.74,
      "ret3y": 10.39
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.1562,
      "ret1w": 0.58,
      "ret1m": 0.75,
      "ret3m": -1.85,
      "ret6m": -19.72,
      "ret1y": -27.53,
      "ret2y": -18.66,
      "ret3y": 1.91
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.952,
      "ret1w": 0.77,
      "ret1m": -0.8,
      "ret3m": -2.58,
      "ret6m": -18.89,
      "ret1y": -24.32,
      "ret2y": -14.2,
      "ret3y": 6.93
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9556,
      "ret1w": 0.77,
      "ret1m": -0.8,
      "ret3m": -2.57,
      "ret6m": -18.73,
      "ret1y": -24.06,
      "ret2y": -14.1,
      "ret3y": 6.62
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2037,
      "ret1w": -0.4,
      "ret1m": 0.53,
      "ret3m": -3.04,
      "ret6m": -12.09,
      "ret1y": -19.83,
      "ret2y": -11.8,
      "ret3y": 4.12
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2326,
      "ret1w": -0.4,
      "ret1m": 0.55,
      "ret3m": -3.01,
      "ret6m": -12.01,
      "ret1y": -19.67,
      "ret2y": -11.44,
      "ret3y": 4.96
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.7178,
      "ret1w": -2.1,
      "ret1m": 0.41,
      "ret3m": -0.66,
      "ret6m": -13.1,
      "ret1y": -25.19,
      "ret2y": -8.69,
      "ret3y": 17.14
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1547,
      "ret1w": 0.02,
      "ret1m": 0.21,
      "ret3m": 0.03,
      "ret6m": -0.64,
      "ret1y": -1.11,
      "ret2y": 0.64,
      "ret3y": 3.6
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1754,
      "ret1w": 0.02,
      "ret1m": 0.21,
      "ret3m": 0.06,
      "ret6m": -0.56,
      "ret1y": -0.97,
      "ret2y": 0.95,
      "ret3y": 4.23
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0897,
      "ret1w": 0.02,
      "ret1m": 0.07,
      "ret3m": 0.22,
      "ret6m": 0.44,
      "ret1y": 0.84,
      "ret2y": 1.89,
      "ret3y": 3.04
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4119,
      "ret1w": 0.0,
      "ret1m": 0.08,
      "ret3m": 0.14,
      "ret6m": 0.17,
      "ret1y": 0.26,
      "ret2y": 0.61,
      "ret3y": 2.74
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4659,
      "ret1w": 0.01,
      "ret1m": 0.09,
      "ret3m": 0.18,
      "ret6m": 0.27,
      "ret1y": 0.46,
      "ret2y": 1.01,
      "ret3y": 3.57
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.8195,
      "ret1w": -0.24,
      "ret1m": 0.38,
      "ret3m": -1.72,
      "ret6m": -13.74,
      "ret1y": -12.87,
      "ret2y": 4.06,
      "ret3y": 24.91
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9671,
      "ret1w": -0.36,
      "ret1m": 0.71,
      "ret3m": -3.47,
      "ret6m": -21.18,
      "ret1y": -22.4,
      "ret2y": -14.76,
      "ret3y": 0.79
    }
  ],
  "fundHistories": {
    "671030": [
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
      }
    ],
    "580008": [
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
      }
    ],
    "540010": [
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
      }
    ],
    "540009": [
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
      }
    ],
    "540008": [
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
      }
    ],
    "540007": [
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
      }
    ],
    "540006": [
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
      }
    ],
    "519975": [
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
      }
    ],
    "519965": [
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
      }
    ],
    "519935": [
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
      }
    ],
    "519714": [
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
      }
    ],
    "519673": [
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
      }
    ],
    "519606": [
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
      }
    ],
    "519193": [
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
      }
    ],
    "501219": [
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
      }
    ],
    "501201": [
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
      }
    ],
    "450009": [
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
      }
    ],
    "399011": [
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
      }
    ],
    "376510": [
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
      }
    ],
    "360001": [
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
      }
    ],
    "970185": [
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
      }
    ],
    "970184": [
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
      }
    ],
    "970121": [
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
      }
    ],
    "970119": [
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
      }
    ],
    "970069": [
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
      }
    ],
    "970067": [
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
      }
    ],
    "959991": [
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
      }
    ],
    "952099": [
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
      }
    ],
    "952035": [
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
      }
    ],
    "952004": [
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
      }
    ],
    "881007": [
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
      }
    ],
    "880007": [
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
      }
    ],
    "770001": [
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
      }
    ],
    "762001": [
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
      }
    ],
    "750005": [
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
      }
    ],
    "750001": [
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
      }
    ],
    "740001": [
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
      }
    ],
    "730002": [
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
      }
    ],
    "730001": [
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
      }
    ],
    "720001": [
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
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": -0.27,
      "nav": 3.9328,
      "price": 3.9328,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 2.6591,
      "price": 2.6591,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": -0.04,
      "nav": 3.3253,
      "price": 3.3253,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": -0.1,
      "nav": 0.8192,
      "price": 0.8192,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": -0.21,
      "nav": 1.8219,
      "price": 1.8219,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": -0.32,
      "nav": 2.5315,
      "price": 2.5315,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": -0.1,
      "nav": 5.2838,
      "price": 5.2838,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": -0.21,
      "nav": 1.646,
      "price": 1.646,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 1.1096,
      "price": 1.1096,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": -0.02,
      "nav": 2.449,
      "price": 2.449,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.08,
      "nav": 1.242,
      "price": 1.242,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": -0.23,
      "nav": 2.136,
      "price": 2.136,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 1.3135,
      "price": 1.3135,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.09,
      "nav": 1.9681,
      "price": 1.9681,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": -0.13,
      "nav": 1.4148,
      "price": 1.4148,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 1.391,
      "price": 1.391,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.11,
      "nav": 2.6487,
      "price": 2.6487,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 0.9,
      "price": 0.9,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 2.5325,
      "price": 2.5325,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": -0.11,
      "nav": 1.1856,
      "price": 1.1856,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 8.05,
      "sharpe": -1.71,
      "calmar": -1.71
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 0.17,
      "sharpe": -8.79,
      "calmar": -8.79
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 1.23,
      "sharpe": -7.32,
      "calmar": -7.32
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 2.97,
      "sharpe": 2.94,
      "calmar": 2.94
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 6.39,
      "sharpe": -2.77,
      "calmar": -2.77
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 9.71,
      "sharpe": -1.26,
      "calmar": -1.26
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 2.92,
      "sharpe": -0.31,
      "calmar": -0.31
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 6.36,
      "sharpe": -2.03,
      "calmar": -2.03
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 2.16,
      "sharpe": -3.08,
      "calmar": -3.08
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 0.49,
      "sharpe": -5.29,
      "calmar": -5.29
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 2.46,
      "sharpe": 2.59,
      "calmar": 2.59
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 6.9,
      "sharpe": -0.42,
      "calmar": -0.42
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 0.36,
      "sharpe": -10.23,
      "calmar": -10.23
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 2.67,
      "sharpe": 1.19,
      "calmar": 1.19
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 3.94,
      "sharpe": -2.36,
      "calmar": -2.36
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 0.21,
      "sharpe": -9.95,
      "calmar": -9.95
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 3.36,
      "sharpe": 0.28,
      "calmar": 0.28
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 0.17,
      "sharpe": 0.56,
      "calmar": 0.56
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 1.98,
      "sharpe": 1.59,
      "calmar": 1.59
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 3.27,
      "sharpe": -0.9,
      "calmar": -0.9
    }
  ],
  "news": [
    {
      "title": "11月份，全国规模以上工业增加值同比增长4.6%，环比增长0.31%。分三大门类看，采矿业增加值同比增长0.3%，制造业增长4.8%，电力、热力、燃气及水生产和供应业增长7.3%。装备制造业增加值同比增长10.2%，高技术制造业增加值增长18.3%，分别快于全部规模以上工业增加值5.6和13.7个百分点。11月份，社会消费品零售总额44096亿元，同比增长0.5%。按经营单位所在地分，城镇消费品零售额37778亿元，同比增长0.3%；乡村消费品零售额6318亿元，增长1.7%。按消费类型分，商品零售额37991亿元，同比增长0.4%；餐饮收入6105亿元，增长0.8%。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "10:00",
      "impact": "neutral"
    },
    {
      "title": "中信建投发文表示，本次改革主要体现四方面特征：一是消费税改革由总体部署进入具体实施阶段，征收环节后移与税制优化协同推进。二是征收环节后移带动部分品目税基扩张，产业链税负分布及行业竞争格局或有所调整。三是本次改革涉及品目约占消费税收入的6%，收入归属暂维持不变，短期财政直接影响相对有限，制度意义更为突出。四是中长期消费税收入下划地方有望推动地方政府由“生产锦标赛”向“消费锦标赛”转变，增强地方促消费内生动力，为扩大内需提供制度性支持。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:24",
      "impact": "neutral"
    },
    {
      "title": "市场监管总局党组书记、局长刘桂平主持召开总局党组（扩大）会议，传达学习中央经济工作会议精神，研究部署贯彻落实举措。会议要求，要提高公平竞争治理效能，促进全国统一大市场建设和国民经济畅通循环。要强化质量支撑和标准引领，推动现代化产业体系加快建设。要强化重点领域风险管控，为经济社会发展营造良好环境。要着力优化营商环境，充分激发市场活力和内生动力。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:20",
      "impact": "neutral"
    },
    {
      "title": "中新社北京12月15日电中国国家统计局15日公布，1—11月份，全国社会消费商品和服务零售总额同比增长2.5%，其中服务零售额增长4.9%，商品零售额增长0.8%。国家统计局新闻发言人王冠华在当天的国新办新闻发布会上说，文旅、体育、健康、教育等服务消费已成为中国消费增长的重要支撑。前11个月，旅游咨询租赁服务、文体休闲服务、交通出行服务等都保持了快速增长。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:18",
      "impact": "neutral"
    },
    {
      "title": "我国内需潜力巨大，关键要破除卡点堵点，把潜力变为势能。日前召开的中央经济工作会议提出，要优化财政金融协同促内需政策，适应融资结构变化优化金融供给，引导金融机构加大对科技创新、“六张网”建设、民营和中小微企业、服务消费等领域的支持力度。财政政策擅长定向支出与风险分担，金融政策具备资金放大器作用，二者结合能够产生“1+1>2”的协同效应。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:18",
      "impact": "neutral"
    },
    {
      "title": "12月15日，国新办召开新闻发布会，国家统计局新闻发言人、总经济师、国民经济综合统计司司长付凌晖，国家统计局新闻发言人、国民经济综合统计司副司长王冠华受邀介绍2026年11月份国民经济运行情况。付凌晖表示，11月份的经济运行情况，总的来说总体平稳，向新向优态势明显。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:08",
      "impact": "neutral"
    },
    {
      "title": "“总的来看，今年以来，我国积极适应全球智能化发展浪潮，抢抓新一轮科技革命和产业变革机遇，扎实推进‘人工智能+’行动，加快培育智能经济新形态，人工智能对经济的赋能作用逐步显现。”12月15日，国家统计局新闻发言人、总经济师、国民经济综合统计司司长付凌晖在国新办新闻发布会上表示，人工智能正在促进产业升级。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:03",
      "impact": "neutral"
    },
    {
      "title": "物价走势既关系宏观政策，也关系居民感受。12月15日，国家统计局新闻发言人、国民经济综合统计司副司长王冠华在国新办新闻发布会上介绍，11月，我国居民消费运行最突出的特点是平稳。前11个月，居民消费价格（CPI）同比上涨0.9%，涨幅和1—10月份持平。11月份，CPI同比上涨0.6%，比上月略微回落0.1个百分点；扣除食品和能源价格后，核心CPI上涨0.8%，涨幅和上月相同。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:01",
      "impact": "neutral"
    },
    {
      "title": "12月15日，国家统计局发布数据显示，11月份，全国规模以上工业增加值同比增长4.6%，全国服务业生产指数同比增长4.3%，社会消费品零售总额44096亿元，同比增长0.5%。国家统计局新闻发言人、总经济师、国民经济综合统计司司长付凌晖用“运行保持总体平稳，向新向优态势明显”来概括当月表现。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:00",
      "impact": "neutral"
    },
    {
      "title": "上证报中国证券网讯（记者李苑）国家统计局新闻发言人、国民经济综合统计司副司长王冠华15日在国新办新闻发布会上表示，既要客观看到当前制约消费潜力释放的堵点难点，更加重视改善居民就业和收入预期，提升消费能力和意愿，同时更要看到消费市场的潜力和空间，持续增加高品质供给、优化消费环境、创新消费场景，更好释放居民消费潜力。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "14:51",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 50,
    "label": "中性",
    "upDownRatio": "3,201/1,399",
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
