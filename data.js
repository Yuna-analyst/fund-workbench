// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-19 15:27:19
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-19 15:27 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-18",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3619.74,
      "change": 3.7,
      "changePct": "+0.10%",
      "high": 3641.24,
      "low": 3603.73,
      "volume": 423009350.0,
      "amount": 620427170000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10722.55,
      "change": -90.68,
      "changePct": "-0.84%",
      "high": 10917.91,
      "low": 10692.83,
      "volume": 521377514.0,
      "amount": 726216300000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2338.39,
      "change": -28.08,
      "changePct": "-1.19%",
      "high": 2397.76,
      "low": 2330.01,
      "volume": 147500711.0,
      "amount": 332871280000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1343.9,
      "change": 3.78,
      "changePct": "+0.28%",
      "high": 1365.13,
      "low": 1336.54,
      "volume": 11120649.0,
      "amount": 85297810000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3990.7,
      "change": -1.84,
      "changePct": "-0.05%",
      "high": 4018.04,
      "low": 3974.1,
      "volume": 139700159.0,
      "amount": 365652700000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6477.87,
      "change": -58.34,
      "changePct": "-0.89%",
      "high": 6597.18,
      "low": 6456.26,
      "volume": 120494496.0,
      "amount": 211210310000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "2.34万亿",
      "label": "成交额",
      "rawAmount": 2341675570000.0,
      "change": ""
    },
    "upDown": {
      "val": "2,654/1,672",
      "label": "涨/跌家数",
      "rawUp": 2654,
      "rawDown": 1672,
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
    "totalInflow": 8.46,
    "totalOutflow": 0,
    "netFlow": 8.46,
    "netFlowTrend": [
      1.69,
      3.38,
      5.08,
      6.77,
      8.46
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
      "inflow": 2.04,
      "pct": 0.56
    },
    {
      "name": "白酒",
      "inflow": 1.31,
      "pct": 0.86
    },
    {
      "name": "煤炭",
      "inflow": 1.2,
      "pct": 0.33
    },
    {
      "name": "芯片",
      "inflow": 1.16,
      "pct": 0.11
    },
    {
      "name": "创新药",
      "inflow": 0.91,
      "pct": 0.26
    },
    {
      "name": "医疗",
      "inflow": 0.84,
      "pct": 0.3
    },
    {
      "name": "医药",
      "inflow": 0.73,
      "pct": 0.79
    },
    {
      "name": "钢铁",
      "inflow": 0.21,
      "pct": 0.1
    },
    {
      "name": "食品",
      "inflow": 0.06,
      "pct": 0.92
    },
    {
      "name": "券商",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "基建",
      "inflow": -0.01,
      "pct": -0.31
    },
    {
      "name": "计算机",
      "inflow": -0.05,
      "pct": -1.12
    },
    {
      "name": "农业",
      "inflow": -0.09,
      "pct": -0.55
    },
    {
      "name": "家电",
      "inflow": -0.11,
      "pct": -0.63
    },
    {
      "name": "电子",
      "inflow": -0.12,
      "pct": -0.48
    },
    {
      "name": "游戏",
      "inflow": -0.28,
      "pct": -0.89
    },
    {
      "name": "传媒",
      "inflow": -0.49,
      "pct": -1.21
    },
    {
      "name": "军工",
      "inflow": -0.5,
      "pct": -0.63
    },
    {
      "name": "有色",
      "inflow": -0.62,
      "pct": -0.37
    },
    {
      "name": "半导体",
      "inflow": -2.35,
      "pct": -0.37
    }
  ],
  "sectors": [
    {
      "name": "食品",
      "code": "515710",
      "price": 0.546,
      "changePct": 0.92,
      "change": 0.005,
      "turnover": 0.19
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.469,
      "changePct": 0.86,
      "change": 0.004,
      "turnover": 4.36
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.383,
      "changePct": 0.79,
      "change": 0.003,
      "turnover": 2.43
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.894,
      "changePct": 0.56,
      "change": 0.005,
      "turnover": 6.81
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.218,
      "changePct": 0.33,
      "change": 0.004,
      "turnover": 4.0
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.337,
      "changePct": 0.3,
      "change": 0.001,
      "turnover": 2.81
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.785,
      "changePct": 0.26,
      "change": 0.002,
      "turnover": 3.05
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.877,
      "changePct": 0.11,
      "change": 0.001,
      "turnover": 3.87
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.011,
      "changePct": 0.1,
      "change": 0.001,
      "turnover": 0.69
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.458,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 5.36
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.951,
      "changePct": -0.31,
      "change": -0.003,
      "turnover": 0.05
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.804,
      "changePct": -0.37,
      "change": -0.003,
      "turnover": 7.82
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.332,
      "changePct": -0.37,
      "change": -0.005,
      "turnover": 2.08
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.62,
      "changePct": -0.48,
      "change": -0.003,
      "turnover": 0.41
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.717,
      "changePct": -0.55,
      "change": -0.004,
      "turnover": 0.3
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.948,
      "changePct": -0.63,
      "change": -0.006,
      "turnover": 1.68
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.42,
      "changePct": -0.63,
      "change": -0.009,
      "turnover": 0.37
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.893,
      "changePct": -0.89,
      "change": -0.008,
      "turnover": 0.94
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 0.974,
      "changePct": -1.12,
      "change": -0.011,
      "turnover": 0.16
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.733,
      "changePct": -1.21,
      "change": -0.009,
      "turnover": 1.62
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.82,
      "changePct": -1.25,
      "change": -0.023,
      "turnover": 0.61
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.226,
      "changePct": -1.37,
      "change": -0.017,
      "turnover": 0.97
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.783,
      "changePct": -1.39,
      "change": -0.011,
      "turnover": 1.17
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.047,
      "changePct": -1.41,
      "change": -0.015,
      "turnover": 0.94
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.387,
      "changePct": -1.49,
      "change": -0.021,
      "turnover": 0.68
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.638,
      "changePct": -1.54,
      "change": -0.01,
      "turnover": 1.02
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.646,
      "changePct": -1.97,
      "change": -0.013,
      "turnover": 8.58
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.419,
      "changePct": -2.1,
      "change": -0.009,
      "turnover": 29.87
    }
  ],
  "etfFlow": [
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.078,
      "changePct": 0.22,
      "amount": 147.15,
      "netFlow": 36.79
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.856,
      "changePct": 0.53,
      "amount": 22.69,
      "netFlow": 5.67
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.956,
      "changePct": 0.1,
      "amount": 11.02,
      "netFlow": 2.76
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.246,
      "changePct": 0.02,
      "amount": 8.18,
      "netFlow": 2.04
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.383,
      "changePct": 0.79,
      "amount": 2.43,
      "netFlow": 0.61
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.82,
      "changePct": -1.25,
      "amount": 0.61,
      "netFlow": -0.15
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.458,
      "changePct": 0.0,
      "amount": 5.36,
      "netFlow": -1.34
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.804,
      "changePct": -0.37,
      "amount": 7.82,
      "netFlow": -1.96
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.517,
      "changePct": -1.03,
      "amount": 38.36,
      "netFlow": -9.59
    },
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.416,
      "changePct": 0.0,
      "amount": 68.03,
      "netFlow": -17.01
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.078,
      "changePct": 0.22,
      "amount": 147.15,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.856,
      "changePct": 0.53,
      "amount": 22.69,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.517,
      "changePct": -1.03,
      "amount": 38.36,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.246,
      "changePct": 0.02,
      "amount": 8.18,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.956,
      "changePct": 0.1,
      "amount": 11.02,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "食品",
      "turnover": 0.19,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "白酒",
      "turnover": 4.36,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医药",
      "turnover": 2.43,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "银行",
      "turnover": 6.81,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "煤炭",
      "turnover": 4.0,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 2.81,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 3.05,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "芯片",
      "turnover": 3.87,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.69,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 5.36,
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
      "name": "半导体",
      "turnover": 7.82,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 2.08,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "电子",
      "turnover": 0.41,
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
      "name": "军工",
      "turnover": 1.68,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "家电",
      "turnover": 0.37,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "游戏",
      "turnover": 0.94,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.16,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "传媒",
      "turnover": 1.62,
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
      "nav": 3.994,
      "ret1w": -2.51,
      "ret1m": 1.33,
      "ret3m": 10.75,
      "ret6m": -16.14,
      "ret1y": -23.05,
      "ret2y": 6.71,
      "ret3y": 69.54
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.735,
      "ret1w": -0.59,
      "ret1m": 3.27,
      "ret3m": 5.16,
      "ret6m": -34.89,
      "ret1y": -46.74,
      "ret2y": -28.94,
      "ret3y": 1.35
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.5038,
      "ret1w": -2.18,
      "ret1m": 6.23,
      "ret3m": 18.75,
      "ret6m": -43.92,
      "ret1y": -49.17,
      "ret2y": -2.17,
      "ret3y": 78.27
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.8048,
      "ret1w": 0.6,
      "ret1m": -1.65,
      "ret3m": 4.06,
      "ret6m": 15.67,
      "ret1y": 24.16,
      "ret2y": 0.89,
      "ret3y": 5.05
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.772,
      "ret1w": -1.77,
      "ret1m": -0.2,
      "ret3m": -4.05,
      "ret6m": -11.77,
      "ret1y": -26.54,
      "ret2y": -33.19,
      "ret3y": -25.28
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.4689,
      "ret1w": -0.46,
      "ret1m": -0.93,
      "ret3m": -1.86,
      "ret6m": -9.38,
      "ret1y": -14.99,
      "ret2y": -30.34,
      "ret3y": 1.46
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.2558,
      "ret1w": -0.25,
      "ret1m": 0.21,
      "ret3m": -0.48,
      "ret6m": -2.31,
      "ret1y": 1.74,
      "ret2y": -1.98,
      "ret3y": 28.07
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.655,
      "ret1w": -0.66,
      "ret1m": 1.91,
      "ret3m": 4.81,
      "ret6m": -15.47,
      "ret1y": -23.98,
      "ret2y": -7.9,
      "ret3y": 22.77
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1113,
      "ret1w": -0.62,
      "ret1m": 0.54,
      "ret3m": 3.09,
      "ret6m": -17.71,
      "ret1y": -23.94,
      "ret2y": -11.03,
      "ret3y": 5.27
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.499,
      "ret1w": -0.44,
      "ret1m": 2.71,
      "ret3m": 1.46,
      "ret6m": -28.78,
      "ret1y": -37.73,
      "ret2y": 8.23,
      "ret3y": 102.51
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.218,
      "ret1w": 0.66,
      "ret1m": -1.3,
      "ret3m": 4.46,
      "ret6m": 11.54,
      "ret1y": 21.19,
      "ret2y": -0.65,
      "ret3y": -5.21
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.118,
      "ret1w": -0.56,
      "ret1m": -0.19,
      "ret3m": -1.12,
      "ret6m": -9.64,
      "ret1y": -4.38,
      "ret2y": -13.87,
      "ret3y": -2.4
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.3403,
      "ret1w": 0.06,
      "ret1m": -0.01,
      "ret3m": 10.89,
      "ret6m": -25.92,
      "ret1y": -48.95,
      "ret2y": -55.45,
      "ret3y": -32.69
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9269,
      "ret1w": 0.45,
      "ret1m": -1.61,
      "ret3m": 1.68,
      "ret6m": 1.72,
      "ret1y": 6.84,
      "ret2y": -2.87,
      "ret3y": -0.58
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.4113,
      "ret1w": -0.79,
      "ret1m": 0.47,
      "ret3m": 3.54,
      "ret6m": -16.29,
      "ret1y": -22.55,
      "ret2y": -8.54,
      "ret3y": 17.62
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.4153,
      "ret1w": -1.95,
      "ret1m": 1.52,
      "ret3m": 10.13,
      "ret6m": -42.51,
      "ret1y": -57.49,
      "ret2y": -5.1,
      "ret3y": 44.88
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6369,
      "ret1w": -0.18,
      "ret1m": -0.06,
      "ret3m": 3.19,
      "ret6m": 3.4,
      "ret1y": 6.07,
      "ret2y": -0.6,
      "ret3y": 8.07
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.904,
      "ret1w": 0.89,
      "ret1m": 0.0,
      "ret3m": 3.43,
      "ret6m": -10.76,
      "ret1y": 3.08,
      "ret2y": -10.14,
      "ret3y": -14.07
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.5012,
      "ret1w": 0.53,
      "ret1m": -0.72,
      "ret3m": 2.66,
      "ret6m": 10.03,
      "ret1y": 13.03,
      "ret2y": 4.9,
      "ret3y": 15.25
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1841,
      "ret1w": -0.48,
      "ret1m": 0.03,
      "ret3m": 2.36,
      "ret6m": -11.63,
      "ret1y": -9.62,
      "ret2y": 0.6,
      "ret3y": 31.99
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9762,
      "ret1w": -0.64,
      "ret1m": 0.95,
      "ret3m": 6.14,
      "ret6m": -22.59,
      "ret1y": -32.87,
      "ret2y": -15.7,
      "ret3y": 4.91
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0397,
      "ret1w": -0.63,
      "ret1m": 0.96,
      "ret3m": 6.19,
      "ret6m": -22.5,
      "ret1y": -32.74,
      "ret2y": -15.37,
      "ret3y": 5.76
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.027,
      "ret1w": 0.18,
      "ret1m": -0.28,
      "ret3m": -0.72,
      "ret6m": -4.87,
      "ret1y": -8.04,
      "ret2y": -4.73,
      "ret3y": -0.56
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0034,
      "ret1w": 0.18,
      "ret1m": -0.26,
      "ret3m": -0.67,
      "ret6m": -4.73,
      "ret1y": -7.76,
      "ret2y": -4.16,
      "ret3y": 0.65
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7104,
      "ret1w": 0.65,
      "ret1m": -0.77,
      "ret3m": 0.23,
      "ret6m": 0.71,
      "ret1y": -1.28,
      "ret2y": -10.71,
      "ret3y": 0.5
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7294,
      "ret1w": 0.65,
      "ret1m": -0.76,
      "ret3m": 0.26,
      "ret6m": 0.83,
      "ret1y": -1.04,
      "ret2y": -10.26,
      "ret3y": 1.5
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.9777,
      "ret1w": -1.22,
      "ret1m": 1.82,
      "ret3m": 5.01,
      "ret6m": -32.08,
      "ret1y": -43.54,
      "ret2y": 0.14,
      "ret3y": 72.15
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2625,
      "ret1w": -0.15,
      "ret1m": 0.71,
      "ret3m": 2.02,
      "ret6m": -8.67,
      "ret1y": -14.2,
      "ret2y": 5.51,
      "ret3y": 45.53
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6923,
      "ret1w": -0.47,
      "ret1m": 1.26,
      "ret3m": 1.55,
      "ret6m": -3.03,
      "ret1y": -16.44,
      "ret2y": -15.81,
      "ret3y": -2.63
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.8428,
      "ret1w": -0.57,
      "ret1m": 1.96,
      "ret3m": 2.31,
      "ret6m": -7.48,
      "ret1y": -18.81,
      "ret2y": 25.41,
      "ret3y": 83.44
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4411,
      "ret1w": -0.02,
      "ret1m": -0.99,
      "ret3m": -2.54,
      "ret6m": -13.61,
      "ret1y": -28.6,
      "ret2y": -2.76,
      "ret3y": 19.28
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4501,
      "ret1w": -0.02,
      "ret1m": -0.97,
      "ret3m": -2.49,
      "ret6m": -13.51,
      "ret1y": -28.45,
      "ret2y": -2.36,
      "ret3y": 20.25
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2597,
      "ret1w": -0.15,
      "ret1m": 0.22,
      "ret3m": -0.4,
      "ret6m": -0.7,
      "ret1y": 0.1,
      "ret2y": -2.21,
      "ret3y": -0.83
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0728,
      "ret1w": 0.26,
      "ret1m": -0.98,
      "ret3m": 0.88,
      "ret6m": -3.68,
      "ret1y": -0.38,
      "ret2y": -8.62,
      "ret3y": 2.64
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合A",
      "type": "混合型",
      "nav": 1.1734,
      "ret1w": 0.6,
      "ret1m": 0.82,
      "ret3m": -0.09,
      "ret6m": -15.39,
      "ret1y": -29.44,
      "ret2y": -21.84,
      "ret3y": -17.89
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.7317,
      "ret1w": -0.45,
      "ret1m": 1.93,
      "ret3m": 4.32,
      "ret6m": -8.8,
      "ret1y": -9.17,
      "ret2y": -3.48,
      "ret3y": 26.32
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.192,
      "ret1w": -1.04,
      "ret1m": 1.25,
      "ret3m": 6.61,
      "ret6m": -36.35,
      "ret1y": -54.45,
      "ret2y": -4.9,
      "ret3y": 77.49
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.5942,
      "ret1w": 0.35,
      "ret1m": 0.0,
      "ret3m": -0.85,
      "ret6m": 6.6,
      "ret1y": 12.65,
      "ret2y": 8.26,
      "ret3y": 7.18
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.499,
      "ret1w": -2.12,
      "ret1m": -0.24,
      "ret3m": 4.02,
      "ret6m": -20.04,
      "ret1y": -42.0,
      "ret2y": -10.32,
      "ret3y": -15.82
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 8.76,
      "ret1w": -2.21,
      "ret1m": 2.35,
      "ret3m": 7.46,
      "ret6m": -42.87,
      "ret1y": -53.91,
      "ret2y": 10.24,
      "ret3y": 96.68
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0421,
      "ret1w": 0.0,
      "ret1m": -0.11,
      "ret3m": -0.12,
      "ret6m": -2.32,
      "ret1y": -4.12,
      "ret2y": -1.52,
      "ret3y": 0.89
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.09,
      "ret1w": 0.0,
      "ret1m": -0.09,
      "ret3m": -0.1,
      "ret6m": -2.29,
      "ret1y": -4.03,
      "ret2y": -1.31,
      "ret3y": 1.51
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0681,
      "ret1w": -0.06,
      "ret1m": -0.04,
      "ret3m": 0.14,
      "ret6m": 0.25,
      "ret1y": 0.61,
      "ret2y": 1.5,
      "ret3y": 2.37
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1021,
      "ret1w": -0.04,
      "ret1m": -0.07,
      "ret3m": 0.04,
      "ret6m": 0.23,
      "ret1y": 0.56,
      "ret2y": 1.43,
      "ret3y": 3.5
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1122,
      "ret1w": -0.04,
      "ret1m": -0.06,
      "ret3m": 0.05,
      "ret6m": 0.29,
      "ret1y": 0.66,
      "ret2y": 1.64,
      "ret3y": 3.93
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0804,
      "ret1w": -0.04,
      "ret1m": 0.01,
      "ret3m": 0.22,
      "ret6m": 0.35,
      "ret1y": 0.69,
      "ret2y": 1.54,
      "ret3y": 2.21
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0959,
      "ret1w": -0.04,
      "ret1m": 0.02,
      "ret3m": 0.25,
      "ret6m": 0.43,
      "ret1y": 0.84,
      "ret2y": 1.86,
      "ret3y": 2.86
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 0.9995,
      "ret1w": -0.26,
      "ret1m": 0.03,
      "ret3m": 0.63,
      "ret6m": -6.33,
      "ret1y": -9.73,
      "ret2y": -1.22,
      "ret3y": 2.77
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1498,
      "ret1w": -0.35,
      "ret1m": 0.06,
      "ret3m": 0.87,
      "ret6m": -6.15,
      "ret1y": -9.79,
      "ret2y": -4.47,
      "ret3y": -2.6
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0069,
      "ret1w": -0.27,
      "ret1m": 0.03,
      "ret3m": 0.66,
      "ret6m": -6.26,
      "ret1y": -9.56,
      "ret2y": -0.83,
      "ret3y": 3.59
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0441,
      "ret1w": -0.05,
      "ret1m": -0.07,
      "ret3m": 0.0,
      "ret6m": 0.11,
      "ret1y": 0.49,
      "ret2y": 1.47,
      "ret3y": 3.09
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0908,
      "ret1w": -0.46,
      "ret1m": -0.31,
      "ret3m": 0.48,
      "ret6m": -7.32,
      "ret1y": -9.51,
      "ret2y": -7.75,
      "ret3y": -1.68
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.2006,
      "ret1w": -0.01,
      "ret1m": -0.15,
      "ret3m": -0.11,
      "ret6m": -0.78,
      "ret1y": -2.0,
      "ret2y": 0.68,
      "ret3y": 8.85
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1197,
      "ret1w": -0.2,
      "ret1m": 0.11,
      "ret3m": 0.51,
      "ret6m": -1.62,
      "ret1y": -4.02,
      "ret2y": 0.57,
      "ret3y": 6.19
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1914,
      "ret1w": -0.19,
      "ret1m": 0.12,
      "ret3m": 0.56,
      "ret6m": -1.51,
      "ret1y": -3.82,
      "ret2y": 0.97,
      "ret3y": 7.09
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.849,
      "ret1w": 7.0,
      "ret1m": 9.86,
      "ret3m": 7.0,
      "ret6m": -21.15,
      "ret1y": -32.05,
      "ret2y": 37.57,
      "ret3y": 76.1
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.8033,
      "ret1w": 2.61,
      "ret1m": 1.97,
      "ret3m": -1.4,
      "ret6m": -5.69,
      "ret1y": -3.28,
      "ret2y": 1.88,
      "ret3y": 19.69
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.5886,
      "ret1w": -0.33,
      "ret1m": -1.03,
      "ret3m": -2.74,
      "ret6m": -11.86,
      "ret1y": -25.82,
      "ret2y": -11.13,
      "ret3y": 14.96
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.1473,
      "ret1w": 5.22,
      "ret1m": 7.75,
      "ret3m": 5.33,
      "ret6m": -11.87,
      "ret1y": -8.61,
      "ret2y": 9.07,
      "ret3y": 24.23
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.9234,
      "ret1w": -0.31,
      "ret1m": -0.3,
      "ret3m": 0.59,
      "ret6m": -0.36,
      "ret1y": -2.02,
      "ret2y": -5.16,
      "ret3y": -2.94
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.1208,
      "ret1w": 3.5,
      "ret1m": 3.83,
      "ret3m": -2.88,
      "ret6m": -18.51,
      "ret1y": -27.47,
      "ret2y": 13.85,
      "ret3y": 37.31
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.156,
      "ret1w": 2.16,
      "ret1m": 0.31,
      "ret3m": -2.9,
      "ret6m": -8.62,
      "ret1y": -10.66,
      "ret2y": -4.79,
      "ret3y": 3.18
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.759,
      "ret1w": 1.07,
      "ret1m": -2.06,
      "ret3m": 2.15,
      "ret6m": -17.95,
      "ret1y": -17.86,
      "ret2y": -28.33,
      "ret3y": -15.29
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.1567,
      "ret1w": 3.52,
      "ret1m": 1.34,
      "ret3m": 1.37,
      "ret6m": -22.77,
      "ret1y": -32.81,
      "ret2y": 26.25,
      "ret3y": 81.37
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.3616,
      "ret1w": 2.16,
      "ret1m": -3.77,
      "ret3m": -5.82,
      "ret6m": -15.61,
      "ret1y": -7.44,
      "ret2y": 4.89,
      "ret3y": 39.25
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4629,
      "ret1w": 2.2,
      "ret1m": -1.38,
      "ret3m": -2.73,
      "ret6m": -15.3,
      "ret1y": -17.01,
      "ret2y": 4.08,
      "ret3y": 31.28
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1017,
      "ret1w": 1.66,
      "ret1m": -2.93,
      "ret3m": -3.21,
      "ret6m": -14.4,
      "ret1y": -20.18,
      "ret2y": -3.93,
      "ret3y": 13.25
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.293,
      "ret1w": 0.86,
      "ret1m": 1.89,
      "ret3m": 1.09,
      "ret6m": 2.62,
      "ret1y": -0.61,
      "ret2y": 6.51,
      "ret3y": -6.3
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.76,
      "ret1w": 1.44,
      "ret1m": -0.56,
      "ret3m": -4.19,
      "ret6m": -15.14,
      "ret1y": -14.98,
      "ret2y": -18.93,
      "ret3y": 23.79
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.1823,
      "ret1w": 3.57,
      "ret1m": 4.91,
      "ret3m": 1.05,
      "ret6m": -16.54,
      "ret1y": -26.95,
      "ret2y": 15.22,
      "ret3y": 27.32
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0162,
      "ret1w": -0.07,
      "ret1m": 0.09,
      "ret3m": 0.34,
      "ret6m": 0.73,
      "ret1y": 1.2,
      "ret2y": 2.71,
      "ret3y": 3.34
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0039,
      "ret1w": -0.06,
      "ret1m": 0.09,
      "ret3m": 0.34,
      "ret6m": 0.76,
      "ret1y": 1.21,
      "ret2y": 2.78,
      "ret3y": 3.5
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.199,
      "ret1w": -0.08,
      "ret1m": 0.5,
      "ret3m": 0.84,
      "ret6m": -14.17,
      "ret1y": -24.5,
      "ret2y": -13.99,
      "ret3y": -1.64
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.211,
      "ret1w": -0.63,
      "ret1m": 0.73,
      "ret3m": 0.77,
      "ret6m": -20.98,
      "ret1y": -30.12,
      "ret2y": -16.0,
      "ret3y": 4.44
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3899,
      "ret1w": -0.2,
      "ret1m": 0.96,
      "ret3m": 2.16,
      "ret6m": -14.76,
      "ret1y": -20.11,
      "ret2y": -9.13,
      "ret3y": 31.49
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数C",
      "type": "指数型",
      "nav": 1.8247,
      "ret1w": -0.02,
      "ret1m": 0.59,
      "ret3m": 0.69,
      "ret6m": -13.94,
      "ret1y": -19.06,
      "ret2y": -6.63,
      "ret3y": 6.86
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数A",
      "type": "指数型",
      "nav": 1.8791,
      "ret1w": -0.02,
      "ret1m": 0.59,
      "ret3m": 0.72,
      "ret6m": -13.86,
      "ret1y": -18.9,
      "ret2y": -6.26,
      "ret3y": 7.72
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.6896,
      "ret1w": -0.85,
      "ret1m": -0.13,
      "ret3m": 3.04,
      "ret6m": -16.06,
      "ret1y": -24.07,
      "ret2y": -7.68,
      "ret3y": 11.3
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5743,
      "ret1w": 0.02,
      "ret1m": 0.08,
      "ret3m": 0.18,
      "ret6m": -10.71,
      "ret1y": -17.58,
      "ret2y": -10.45,
      "ret3y": 4.06
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.44,
      "ret1w": -0.61,
      "ret1m": -0.13,
      "ret3m": 1.96,
      "ret6m": -8.55,
      "ret1y": -11.34,
      "ret2y": -2.72,
      "ret3y": 20.01
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4714,
      "ret1w": -0.3,
      "ret1m": 1.03,
      "ret3m": 1.45,
      "ret6m": -24.43,
      "ret1y": -37.27,
      "ret2y": -16.23,
      "ret3y": 7.5
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.991,
      "ret1w": 0.44,
      "ret1m": 0.23,
      "ret3m": -0.28,
      "ret6m": -5.06,
      "ret1y": -3.26,
      "ret2y": -9.02,
      "ret3y": 4.76
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4169,
      "ret1w": 0.5,
      "ret1m": -4.11,
      "ret3m": -3.35,
      "ret6m": -6.28,
      "ret1y": -4.04,
      "ret2y": 0.3,
      "ret3y": 23.43
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.1945,
      "ret1w": 4.1,
      "ret1m": 5.12,
      "ret3m": 1.37,
      "ret6m": -6.93,
      "ret1y": -8.12,
      "ret2y": 4.85,
      "ret3y": 13.2
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.164,
      "ret1w": -0.5,
      "ret1m": 0.95,
      "ret3m": 0.08,
      "ret6m": -20.46,
      "ret1y": -31.44,
      "ret2y": -17.18,
      "ret3y": 2.97
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9474,
      "ret1w": 0.14,
      "ret1m": 0.29,
      "ret3m": 1.81,
      "ret6m": -19.12,
      "ret1y": -28.78,
      "ret2y": -12.35,
      "ret3y": 7.61
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9511,
      "ret1w": 0.14,
      "ret1m": 0.3,
      "ret3m": 1.83,
      "ret6m": -18.96,
      "ret1y": -28.54,
      "ret2y": -12.24,
      "ret3y": 7.35
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2079,
      "ret1w": 0.0,
      "ret1m": -0.05,
      "ret3m": 0.9,
      "ret6m": -12.32,
      "ret1y": -24.17,
      "ret2y": -11.54,
      "ret3y": 6.68
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.237,
      "ret1w": 0.0,
      "ret1m": -0.04,
      "ret3m": 0.94,
      "ret6m": -12.23,
      "ret1y": -24.02,
      "ret2y": -11.18,
      "ret3y": 7.54
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.7304,
      "ret1w": -0.74,
      "ret1m": -1.38,
      "ret3m": 9.72,
      "ret6m": -13.0,
      "ret1y": -30.81,
      "ret2y": -8.5,
      "ret3y": 21.05
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1511,
      "ret1w": -0.16,
      "ret1m": -0.29,
      "ret3m": 0.09,
      "ret6m": -1.09,
      "ret1y": -1.69,
      "ret2y": 0.36,
      "ret3y": 3.46
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1718,
      "ret1w": -0.15,
      "ret1m": -0.29,
      "ret3m": 0.11,
      "ret6m": -1.01,
      "ret1y": -1.55,
      "ret2y": 0.67,
      "ret3y": 4.1
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0891,
      "ret1w": -0.06,
      "ret1m": -0.04,
      "ret3m": 0.16,
      "ret6m": 0.33,
      "ret1y": 0.77,
      "ret2y": 1.81,
      "ret3y": 2.96
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4103,
      "ret1w": -0.09,
      "ret1m": -0.11,
      "ret3m": 0.04,
      "ret6m": 0.06,
      "ret1y": 0.19,
      "ret2y": 0.47,
      "ret3y": 2.87
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4643,
      "ret1w": -0.09,
      "ret1m": -0.1,
      "ret3m": 0.08,
      "ret6m": 0.17,
      "ret1y": 0.4,
      "ret2y": 0.87,
      "ret3y": 3.7
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.8126,
      "ret1w": -0.77,
      "ret1m": -0.61,
      "ret3m": 0.75,
      "ret6m": -15.41,
      "ret1y": -18.49,
      "ret2y": 4.14,
      "ret3y": 26.27
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9606,
      "ret1w": -0.57,
      "ret1m": -1.03,
      "ret3m": 1.47,
      "ret6m": -22.01,
      "ret1y": -24.57,
      "ret2y": -15.98,
      "ret3y": 0.06
    }
  ],
  "fundHistories": {
    "671030": [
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
      }
    ],
    "580008": [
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
      }
    ],
    "540010": [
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
      }
    ],
    "540009": [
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
      }
    ],
    "540008": [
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
      }
    ],
    "540007": [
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
      }
    ],
    "540006": [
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
      }
    ],
    "519975": [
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
      }
    ],
    "519965": [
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
      }
    ],
    "519935": [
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
      }
    ],
    "519714": [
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
      }
    ],
    "519673": [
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
      }
    ],
    "519606": [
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
      }
    ],
    "519193": [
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
      }
    ],
    "501219": [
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
      }
    ],
    "501201": [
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
      }
    ],
    "450009": [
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
      }
    ],
    "399011": [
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
      }
    ],
    "376510": [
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
      }
    ],
    "360001": [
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
      }
    ],
    "970185": [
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
      }
    ],
    "970184": [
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
      }
    ],
    "970121": [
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
      }
    ],
    "970119": [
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
      }
    ],
    "970069": [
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
      }
    ],
    "970067": [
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
      }
    ],
    "959991": [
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
      }
    ],
    "952099": [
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
      }
    ],
    "952035": [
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
      }
    ],
    "952004": [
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
      }
    ],
    "881007": [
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
      }
    ],
    "880007": [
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
      }
    ],
    "770001": [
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
      }
    ],
    "762001": [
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
      }
    ],
    "750005": [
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
      }
    ],
    "750001": [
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
      }
    ],
    "740001": [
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
      }
    ],
    "730002": [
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
      }
    ],
    "730001": [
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
      }
    ],
    "720001": [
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
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 3.994,
      "price": 3.994,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": -0.16,
      "nav": 2.735,
      "price": 2.735,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": -0.31,
      "nav": 3.5038,
      "price": 3.5038,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": 0.08,
      "nav": 0.8048,
      "price": 0.8048,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 1.772,
      "price": 1.772,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": 0.05,
      "nav": 2.4689,
      "price": 2.4689,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": -0.01,
      "nav": 5.2558,
      "price": 5.2558,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": -0.1,
      "nav": 1.655,
      "price": 1.655,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": -0.03,
      "nav": 1.1113,
      "price": 1.1113,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": -0.14,
      "nav": 2.499,
      "price": 2.499,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": 0.07,
      "nav": 1.218,
      "price": 1.218,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 2.118,
      "price": 2.118,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": 0.0,
      "nav": 1.3403,
      "price": 1.3403,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": 0.08,
      "nav": 1.9269,
      "price": 1.9269,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": -0.02,
      "nav": 1.4113,
      "price": 1.4113,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": -0.08,
      "nav": 1.4153,
      "price": 1.4153,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": 0.0,
      "nav": 2.6369,
      "price": 2.6369,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": -0.0,
      "nav": 0.904,
      "price": 0.904,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": 0.04,
      "nav": 2.5012,
      "price": 2.5012,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": -0.0,
      "nav": 1.1841,
      "price": 1.1841,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 2.0,
      "sharpe": -3.64,
      "calmar": -3.64
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 4.91,
      "sharpe": -5.65,
      "calmar": -5.65
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 9.35,
      "sharpe": -4.38,
      "calmar": -4.38
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 2.47,
      "sharpe": 3.63,
      "calmar": 3.63
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 0.3,
      "sharpe": -5.1,
      "calmar": -5.1
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 1.4,
      "sharpe": -2.53,
      "calmar": -2.53
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.32,
      "sharpe": 0.33,
      "calmar": 0.33
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 2.86,
      "sharpe": -3.47,
      "calmar": -3.47
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 0.81,
      "sharpe": -4.32,
      "calmar": -4.32
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 4.06,
      "sharpe": -4.89,
      "calmar": -4.89
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 1.95,
      "sharpe": 3.36,
      "calmar": 3.36
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 0.29,
      "sharpe": -0.84,
      "calmar": -0.84
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 0.01,
      "sharpe": -9.77,
      "calmar": -9.77
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 2.42,
      "sharpe": 1.03,
      "calmar": 1.03
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 0.7,
      "sharpe": -4.12,
      "calmar": -4.12
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 2.28,
      "sharpe": -8.82,
      "calmar": -8.82
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.09,
      "sharpe": 1.2,
      "calmar": 1.2
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 0.0,
      "sharpe": 0.51,
      "calmar": 0.51
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 1.08,
      "sharpe": 2.28,
      "calmar": 2.28
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 0.04,
      "sharpe": -1.91,
      "calmar": -1.91
    }
  ],
  "news": [
    {
      "title": "12月17日至19日，30家长三角主流媒体记者走进广德。在“一地六县”合作区广德展示中心，讲解员介绍广德经开区环保配套时，用了一个词：“超前。”她说，污水处理厂、电镀中心、省级固废处理中心、标准化厂房，很多配套都是先建好再迎企业，而非企业来了再补。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:13",
      "impact": "neutral"
    },
    {
      "title": "央视网消息：12月18日，国家邮政局举行新闻发布会，发布前11个月邮政行业主要指标数据。今年以来，我国邮政行业继续保持稳定增长。国家邮政局最新数据显示，1—11月，邮政行业寄递业务量累计完成2026.3亿件，同比增长3.0%。其中，快递业务量累计完成1869.9亿件，同比增长3.5%。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "21:59",
      "impact": "neutral"
    },
    {
      "title": "12月18日，天津大学、华东师范大学校友“走进普陀”活动在普陀举行。两校校友企业家代表分两路深入产业一线，走访淘宝闪购、波克城市、上海化工研究院、华东电力设计院及沿沪宁协同创新中心、大宗商品贸易共享空间等处。一条武宁路，“厚度变了”上海化工研究院实验楼前，福瑞科技董事长许保云和20多位天津大学校友一起走进这栋她熟悉的大楼。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "21:46",
      "impact": "neutral"
    },
    {
      "title": "12月19日，中国钢铁工业协会党委书记、副会长兼秘书长姜维在2027钢铁市场展望暨“我的钢铁”年会上表示，未来十年国内用钢需求总体呈波动下降趋势，但水网、新型电网、算力网等“六张网”建设将带来结构性钢材增量，五年内“六张网”总投资约为21.3万亿元，钢材需求量合计测算为1.135亿吨。姜维表示，“十四五”期间，国内钢铁表观消费连续下降，钢铁需求结构持续变化。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "21:15",
      "impact": "neutral"
    },
    {
      "title": "上证报中国证券网讯（记者王凯丰）日前，上交所发布央国企上市公司并购重组典型案例汇编，国旅联合跨界并购润田实业作为国有企业利用上市平台整合省内优质资源、实现国有资产证券化的典型案例入选。该项目是“并购六条”落地后，A股首单ST公司跨界并购消费类资产的落地项目，被视为地方国资盘活上市平台、推动优质消费资产证券化的代表性样本。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "21:13",
      "impact": "neutral"
    },
    {
      "title": "新华财经上海12月19日电（谷青竹）外贸作为拉动经济增长的“三驾马车”之一，是观察区域经济走势的重要标尺。12月14日至19日，上海、宁波、嘉兴、南通、义乌陆续披露2026年前11个月的外贸数据，均交出亮眼的成绩单。其中，最具突破意义的是宁波：今年前11个月，宁波货物贸易进出口1.48万亿元人民币，同比（下同）增长11.5%。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "21:10",
      "impact": "neutral"
    },
    {
      "title": "12月19日，国家能源局公布11月全社会用电量等多组数据。数据显示，11月份，全社会用电量达到8720亿千瓦时，同比增长4.3%，较9月、10月明显回升，分别提高3.1和2.8个百分点，为下半年以来最高增速。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "21:08",
      "impact": "neutral"
    },
    {
      "title": "19日，中国气象局与交通运输部联合发布全国主要公路气象预报，12月19日20时至20日20时，安徽东南部、浙江中北部等地部分地区有大雪，局地暴雪；湖南南部、福建中部、浙江南部等地局地有冻雨或冰粒。上海、浙江南部、福建、江西南部、广东、广西东部、海南岛等地部分地区有小到中雨。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "21:01",
      "impact": "neutral"
    },
    {
      "title": "近日，联合国开发计划署发布的《2026年人类发展报告》显示，2025年，中国人类发展指数达到0.813，位列全球第74位，首次迈入“极高人类发展水平”行列。这是什么概念？不同于GDP只衡量单一经济发展水平，人类发展指数衡量的是健康、教育和收入情况，反映一个国家全面发展水平。报告显示，在1990年处于“低人类发展水平”的国家中，中国是首个迈入“极高人类发展水平”的国家。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "20:50",
      "impact": "neutral"
    },
    {
      "title": "2026年12月召开的中央经济工作会议在部署2027年经济工作时提出，加快推进“十五五”规划109项重大工程项目和“六张网”规划建设，优化用好新型政策性金融工具。12月11日，财政部召开党组会议，传达学习中央经济工作会议精神，研究财政部门贯彻落实工作。会议强调，按照中央经济工作会议精神，明年要实施更加积极有效的财政政策，保持适当的财政赤字、债务规模和财政支出强度。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "20:37",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 48,
    "label": "中性",
    "upDownRatio": "2,654/1,672",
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
