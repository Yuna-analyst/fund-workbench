// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-17 16:26:33
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-17 16:26 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-17",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3616.04,
      "change": -6.1,
      "changePct": "-0.17%",
      "high": 3633.41,
      "low": 3612.02,
      "volume": 390367016.0,
      "amount": 624270870000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10813.23,
      "change": 7.04,
      "changePct": "+0.07%",
      "high": 10930.45,
      "low": 10800.97,
      "volume": 483184339.0,
      "amount": 727146490000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2366.47,
      "change": 7.26,
      "changePct": "+0.31%",
      "high": 2401.39,
      "low": 2361.05,
      "volume": 138957204.0,
      "amount": 340354580000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1340.12,
      "change": -3.67,
      "changePct": "-0.27%",
      "high": 1357.05,
      "low": 1334.18,
      "volume": 9805536.0,
      "amount": 83927090000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3992.54,
      "change": -2.66,
      "changePct": "-0.07%",
      "high": 4015.23,
      "low": 3987.81,
      "volume": 141736854.0,
      "amount": 392092820000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6536.21,
      "change": -25.91,
      "changePct": "-0.39%",
      "high": 6617.9,
      "low": 6531.31,
      "volume": 110588808.0,
      "amount": 222500650000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "2.39万亿",
      "label": "成交额",
      "rawAmount": 2390292500000.0,
      "change": ""
    },
    "upDown": {
      "val": "2,930/1,534",
      "label": "涨/跌家数",
      "rawUp": 2930,
      "rawDown": 1534,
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
    "totalInflow": 14.35,
    "totalOutflow": 0,
    "netFlow": 14.35,
    "netFlowTrend": [
      2.87,
      5.74,
      8.61,
      11.48,
      14.35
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
      "inflow": 8.99,
      "pct": 1.66
    },
    {
      "name": "5G",
      "inflow": 2.57,
      "pct": 1.7
    },
    {
      "name": "医疗",
      "inflow": 0.75,
      "pct": 0.3
    },
    {
      "name": "有色",
      "inflow": 0.64,
      "pct": 0.83
    },
    {
      "name": "军工",
      "inflow": 0.56,
      "pct": 0.1
    },
    {
      "name": "人工智能",
      "inflow": 0.31,
      "pct": 0.89
    },
    {
      "name": "云计算",
      "inflow": 0.24,
      "pct": 0.36
    },
    {
      "name": "农业",
      "inflow": 0.1,
      "pct": 0.28
    },
    {
      "name": "家电",
      "inflow": 0.1,
      "pct": 0.21
    },
    {
      "name": "电子",
      "inflow": 0.09,
      "pct": 0.48
    },
    {
      "name": "基建",
      "inflow": -0.01,
      "pct": -0.52
    },
    {
      "name": "计算机",
      "inflow": -0.04,
      "pct": -0.1
    },
    {
      "name": "钢铁",
      "inflow": -0.2,
      "pct": -0.79
    },
    {
      "name": "新能源",
      "inflow": -0.29,
      "pct": -0.65
    },
    {
      "name": "地产",
      "inflow": -0.5,
      "pct": -0.28
    },
    {
      "name": "券商",
      "inflow": -0.97,
      "pct": -0.43
    },
    {
      "name": "创新药",
      "inflow": -0.97,
      "pct": -0.63
    },
    {
      "name": "芯片",
      "inflow": -1.21,
      "pct": -0.23
    },
    {
      "name": "半导体",
      "inflow": -2.53,
      "pct": -0.25
    },
    {
      "name": "银行",
      "inflow": -2.7,
      "pct": -0.34
    }
  ],
  "sectors": [
    {
      "name": "5G",
      "code": "515050",
      "price": 0.659,
      "changePct": 1.7,
      "change": 0.011,
      "turnover": 8.57
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.428,
      "changePct": 1.66,
      "change": 0.007,
      "turnover": 29.98
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.794,
      "changePct": 0.89,
      "change": 0.007,
      "turnover": 1.03
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.337,
      "changePct": 0.83,
      "change": 0.011,
      "turnover": 2.15
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.623,
      "changePct": 0.48,
      "change": 0.003,
      "turnover": 0.3
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.408,
      "changePct": 0.36,
      "change": 0.005,
      "turnover": 0.79
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.336,
      "changePct": 0.3,
      "change": 0.001,
      "turnover": 2.51
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.721,
      "changePct": 0.28,
      "change": 0.002,
      "turnover": 0.33
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.429,
      "changePct": 0.21,
      "change": 0.003,
      "turnover": 0.35
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.954,
      "changePct": 0.1,
      "change": 0.001,
      "turnover": 1.85
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 0.985,
      "changePct": -0.1,
      "change": -0.001,
      "turnover": 0.13
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.876,
      "changePct": -0.23,
      "change": -0.002,
      "turnover": 4.04
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.807,
      "changePct": -0.25,
      "change": -0.002,
      "turnover": 8.44
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.062,
      "changePct": -0.28,
      "change": -0.003,
      "turnover": 1.66
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.889,
      "changePct": -0.34,
      "change": -0.003,
      "turnover": 9.0
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.458,
      "changePct": -0.43,
      "change": -0.002,
      "turnover": 3.24
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.954,
      "changePct": -0.52,
      "change": -0.005,
      "turnover": 0.03
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.783,
      "changePct": -0.63,
      "change": -0.005,
      "turnover": 3.23
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.843,
      "changePct": -0.65,
      "change": -0.012,
      "turnover": 0.97
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.01,
      "changePct": -0.79,
      "change": -0.008,
      "turnover": 0.65
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.742,
      "changePct": -0.8,
      "change": -0.006,
      "turnover": 1.45
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.243,
      "changePct": -0.8,
      "change": -0.01,
      "turnover": 0.7
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.214,
      "changePct": -0.82,
      "change": -0.01,
      "turnover": 4.35
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.465,
      "changePct": -0.85,
      "change": -0.004,
      "turnover": 6.02
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.901,
      "changePct": -0.88,
      "change": -0.008,
      "turnover": 0.64
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.648,
      "changePct": -1.07,
      "change": -0.007,
      "turnover": 1.04
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.541,
      "changePct": -1.28,
      "change": -0.007,
      "turnover": 0.25
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.38,
      "changePct": -1.55,
      "change": -0.006,
      "turnover": 3.28
    }
  ],
  "etfFlow": [
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.843,
      "changePct": -0.65,
      "amount": 0.97,
      "netFlow": -0.24
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.458,
      "changePct": -0.43,
      "amount": 3.24,
      "netFlow": -0.81
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.38,
      "changePct": -1.55,
      "amount": 3.28,
      "netFlow": -0.82
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.245,
      "changePct": -0.12,
      "amount": 5.67,
      "netFlow": -1.42
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.952,
      "changePct": -0.15,
      "amount": 8.29,
      "netFlow": -2.07
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.807,
      "changePct": -0.25,
      "amount": 8.44,
      "netFlow": -2.11
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.841,
      "changePct": -0.18,
      "amount": 11.71,
      "netFlow": -2.93
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.585,
      "changePct": -0.44,
      "amount": 28.81,
      "netFlow": -7.2
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.069,
      "changePct": -0.05,
      "amount": 66.91,
      "netFlow": -16.73
    },
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.416,
      "changePct": -0.21,
      "amount": 69.5,
      "netFlow": -17.38
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.069,
      "changePct": -0.05,
      "amount": 66.91,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.841,
      "changePct": -0.18,
      "amount": 11.71,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.585,
      "changePct": -0.44,
      "amount": 28.81,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.245,
      "changePct": -0.12,
      "amount": 5.67,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.952,
      "changePct": -0.15,
      "amount": 8.29,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "5G",
      "turnover": 8.57,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "通信",
      "turnover": 29.98,
      "percentile": 80,
      "level": "高",
      "status": "高拥挤"
    },
    {
      "name": "人工智能",
      "turnover": 1.03,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 2.15,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "电子",
      "turnover": 0.3,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "云计算",
      "turnover": 0.79,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 2.51,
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
      "name": "家电",
      "turnover": 0.35,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 1.85,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.13,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "芯片",
      "turnover": 4.04,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "半导体",
      "turnover": 8.44,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "地产",
      "turnover": 1.66,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "银行",
      "turnover": 9.0,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 3.24,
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
      "name": "创新药",
      "turnover": 3.23,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.97,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.65,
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
      "nav": 4.0968,
      "ret1w": 0.42,
      "ret1m": 2.75,
      "ret3m": 11.65,
      "ret6m": -11.63,
      "ret1y": -19.25,
      "ret2y": 7.74,
      "ret3y": 79.71
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.7513,
      "ret1w": 1.02,
      "ret1m": 1.27,
      "ret3m": 6.24,
      "ret6m": -33.02,
      "ret1y": -45.46,
      "ret2y": -29.35,
      "ret3y": 2.4
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.582,
      "ret1w": 1.51,
      "ret1m": 5.09,
      "ret3m": 23.99,
      "ret6m": -40.49,
      "ret1y": -46.66,
      "ret2y": -1.38,
      "ret3y": 85.26
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.8,
      "ret1w": -0.62,
      "ret1m": -1.21,
      "ret3m": 2.52,
      "ret6m": 15.39,
      "ret1y": 21.62,
      "ret2y": 0.31,
      "ret3y": 4.4
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.8039,
      "ret1w": -1.99,
      "ret1m": 1.59,
      "ret3m": -3.58,
      "ret6m": -7.24,
      "ret1y": -26.39,
      "ret2y": -32.64,
      "ret3y": -24.08
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.4804,
      "ret1w": -0.62,
      "ret1m": 0.76,
      "ret3m": -2.92,
      "ret6m": -7.76,
      "ret1y": -16.18,
      "ret2y": -29.65,
      "ret3y": 1.97
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.2691,
      "ret1w": -0.43,
      "ret1m": 0.63,
      "ret3m": -0.18,
      "ret6m": -1.22,
      "ret1y": 0.12,
      "ret2y": -1.83,
      "ret3y": 28.42
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.666,
      "ret1w": 0.36,
      "ret1m": 2.02,
      "ret3m": 5.51,
      "ret6m": -13.09,
      "ret1y": -22.76,
      "ret2y": -7.34,
      "ret3y": 24.61
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1182,
      "ret1w": 0.24,
      "ret1m": 0.23,
      "ret3m": 4.59,
      "ret6m": -15.72,
      "ret1y": -23.05,
      "ret2y": -11.03,
      "ret3y": 6.33
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.51,
      "ret1w": 0.56,
      "ret1m": 1.74,
      "ret3m": 1.78,
      "ret6m": -26.48,
      "ret1y": -35.28,
      "ret2y": 6.4,
      "ret3y": 106.58
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.21,
      "ret1w": -0.66,
      "ret1m": -1.71,
      "ret3m": 2.72,
      "ret6m": 11.73,
      "ret1y": 18.86,
      "ret2y": -1.31,
      "ret3y": -5.98
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.13,
      "ret1w": 1.14,
      "ret1m": 0.61,
      "ret3m": -2.25,
      "ret6m": -7.87,
      "ret1y": -3.14,
      "ret2y": -11.95,
      "ret3y": -1.39
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.3395,
      "ret1w": -1.67,
      "ret1m": -3.18,
      "ret3m": 12.75,
      "ret6m": -23.03,
      "ret1y": -50.48,
      "ret2y": -56.57,
      "ret3y": -30.66
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9183,
      "ret1w": -0.67,
      "ret1m": -1.62,
      "ret3m": 0.38,
      "ret6m": 1.66,
      "ret1y": 4.28,
      "ret2y": -3.49,
      "ret3y": -0.81
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.4226,
      "ret1w": 0.32,
      "ret1m": 0.72,
      "ret3m": 4.73,
      "ret6m": -14.19,
      "ret1y": -21.55,
      "ret2y": -7.68,
      "ret3y": 19.05
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.4434,
      "ret1w": 0.52,
      "ret1m": 0.76,
      "ret3m": 13.04,
      "ret6m": -39.72,
      "ret1y": -54.9,
      "ret2y": -5.78,
      "ret3y": 48.57
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6416,
      "ret1w": -0.14,
      "ret1m": -0.06,
      "ret3m": 2.69,
      "ret6m": 5.06,
      "ret1y": 3.58,
      "ret2y": 0.08,
      "ret3y": 8.28
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.896,
      "ret1w": -0.67,
      "ret1m": -2.08,
      "ret3m": 0.79,
      "ret6m": -10.85,
      "ret1y": 5.04,
      "ret2y": -11.02,
      "ret3y": -14.99
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.488,
      "ret1w": -0.6,
      "ret1m": -0.83,
      "ret3m": 1.63,
      "ret6m": 9.66,
      "ret1y": 10.59,
      "ret2y": 4.54,
      "ret3y": 14.86
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1898,
      "ret1w": 0.06,
      "ret1m": -0.05,
      "ret3m": 2.45,
      "ret6m": -9.9,
      "ret1y": -9.4,
      "ret2y": 1.4,
      "ret3y": 33.44
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9825,
      "ret1w": 0.15,
      "ret1m": 0.4,
      "ret3m": 7.79,
      "ret6m": -21.01,
      "ret1y": -31.78,
      "ret2y": -15.85,
      "ret3y": 6.48
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0463,
      "ret1w": 0.14,
      "ret1m": 0.4,
      "ret3m": 7.82,
      "ret6m": -20.94,
      "ret1y": -31.65,
      "ret2y": -15.53,
      "ret3y": 7.32
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0252,
      "ret1w": -0.05,
      "ret1m": -0.28,
      "ret3m": -1.18,
      "ret6m": -4.73,
      "ret1y": -8.05,
      "ret2y": -4.85,
      "ret3y": -0.57
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0016,
      "ret1w": -0.05,
      "ret1m": -0.27,
      "ret3m": -1.14,
      "ret6m": -4.59,
      "ret1y": -7.76,
      "ret2y": -4.28,
      "ret3y": 0.63
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7058,
      "ret1w": -0.77,
      "ret1m": -0.83,
      "ret3m": -0.72,
      "ret6m": 1.22,
      "ret1y": -2.19,
      "ret2y": -11.79,
      "ret3y": 0.17
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7247,
      "ret1w": -0.77,
      "ret1m": -0.82,
      "ret3m": -0.69,
      "ret6m": 1.34,
      "ret1y": -1.94,
      "ret2y": -11.34,
      "ret3y": 1.19
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 2.0021,
      "ret1w": 0.94,
      "ret1m": 1.9,
      "ret3m": 7.04,
      "ret6m": -30.1,
      "ret1y": -41.14,
      "ret2y": -1.3,
      "ret3y": 75.09
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2658,
      "ret1w": -0.09,
      "ret1m": 0.43,
      "ret3m": 1.1,
      "ret6m": -6.85,
      "ret1y": -13.06,
      "ret2y": 5.1,
      "ret3y": 46.3
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6956,
      "ret1w": 0.56,
      "ret1m": 1.43,
      "ret3m": 0.46,
      "ret6m": -1.22,
      "ret1y": -16.78,
      "ret2y": -15.71,
      "ret3y": -1.79
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.865,
      "ret1w": 0.57,
      "ret1m": 1.89,
      "ret3m": 1.94,
      "ret6m": -4.52,
      "ret1y": -15.84,
      "ret2y": 24.95,
      "ret3y": 85.55
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4412,
      "ret1w": -0.47,
      "ret1m": -2.52,
      "ret3m": -1.89,
      "ret6m": -12.51,
      "ret1y": -26.87,
      "ret2y": -3.56,
      "ret3y": 19.21
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4502,
      "ret1w": -0.46,
      "ret1m": -2.51,
      "ret3m": -1.85,
      "ret6m": -12.43,
      "ret1y": -26.71,
      "ret2y": -3.16,
      "ret3y": 20.18
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2616,
      "ret1w": 0.04,
      "ret1m": 0.13,
      "ret3m": -0.1,
      "ret6m": -0.54,
      "ret1y": -0.43,
      "ret2y": -2.07,
      "ret3y": -0.76
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.07,
      "ret1w": -0.69,
      "ret1m": -0.74,
      "ret3m": 0.58,
      "ret6m": -3.23,
      "ret1y": -2.2,
      "ret2y": -8.69,
      "ret3y": 2.48
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合A",
      "type": "混合型",
      "nav": 1.1664,
      "ret1w": -0.31,
      "ret1m": 0.55,
      "ret3m": -0.39,
      "ret6m": -14.76,
      "ret1y": -29.37,
      "ret2y": -22.84,
      "ret3y": -18.22
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.7441,
      "ret1w": 0.58,
      "ret1m": 1.77,
      "ret3m": 5.49,
      "ret6m": -7.45,
      "ret1y": -9.52,
      "ret2y": -3.69,
      "ret3y": 26.94
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.215,
      "ret1w": 0.32,
      "ret1m": 0.45,
      "ret3m": 9.06,
      "ret6m": -34.29,
      "ret1y": -51.67,
      "ret2y": -7.13,
      "ret3y": 82.91
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.5887,
      "ret1w": -0.72,
      "ret1m": -0.11,
      "ret3m": -1.08,
      "ret6m": 5.85,
      "ret1y": 9.64,
      "ret2y": 9.05,
      "ret3y": 7.24
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.5098,
      "ret1w": 0.57,
      "ret1m": 1.03,
      "ret3m": 4.96,
      "ret6m": -16.26,
      "ret1y": -39.02,
      "ret2y": -6.58,
      "ret3y": -13.27
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 8.958,
      "ret1w": 1.6,
      "ret1m": 2.82,
      "ret3m": 14.0,
      "ret6m": -40.11,
      "ret1y": -51.39,
      "ret2y": 8.67,
      "ret3y": 100.67
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0421,
      "ret1w": 0.0,
      "ret1m": -0.12,
      "ret3m": -0.13,
      "ret6m": -2.17,
      "ret1y": -3.9,
      "ret2y": -1.45,
      "ret3y": 0.91
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.09,
      "ret1w": 0.0,
      "ret1m": -0.12,
      "ret3m": -0.11,
      "ret6m": -2.14,
      "ret1y": -3.8,
      "ret2y": -1.24,
      "ret3y": 1.53
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0687,
      "ret1w": 0.0,
      "ret1m": 0.02,
      "ret3m": 0.21,
      "ret6m": 0.34,
      "ret1y": 0.69,
      "ret2y": 1.57,
      "ret3y": 2.41
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1025,
      "ret1w": -0.03,
      "ret1m": -0.04,
      "ret3m": 0.09,
      "ret6m": 0.27,
      "ret1y": 0.6,
      "ret2y": 1.47,
      "ret3y": 3.54
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1126,
      "ret1w": -0.03,
      "ret1m": -0.03,
      "ret3m": 0.11,
      "ret6m": 0.32,
      "ret1y": 0.71,
      "ret2y": 1.68,
      "ret3y": 3.97
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0808,
      "ret1w": 0.01,
      "ret1m": 0.08,
      "ret3m": 0.27,
      "ret6m": 0.41,
      "ret1y": 0.75,
      "ret2y": 1.59,
      "ret3y": 2.22
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0963,
      "ret1w": 0.02,
      "ret1m": 0.09,
      "ret3m": 0.3,
      "ret6m": 0.49,
      "ret1y": 0.89,
      "ret2y": 1.91,
      "ret3y": 2.87
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 1.0021,
      "ret1w": 0.04,
      "ret1m": 0.03,
      "ret3m": 1.02,
      "ret6m": -5.55,
      "ret1y": -9.16,
      "ret2y": -1.04,
      "ret3y": 3.14
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1538,
      "ret1w": 0.14,
      "ret1m": 0.18,
      "ret3m": 1.25,
      "ret6m": -5.23,
      "ret1y": -9.13,
      "ret2y": -3.87,
      "ret3y": -2.34
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0096,
      "ret1w": 0.05,
      "ret1m": 0.04,
      "ret3m": 1.05,
      "ret6m": -5.45,
      "ret1y": -8.99,
      "ret2y": -0.65,
      "ret3y": 3.97
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0446,
      "ret1w": -0.02,
      "ret1m": -0.01,
      "ret3m": 0.06,
      "ret6m": 0.16,
      "ret1y": 0.56,
      "ret2y": 1.53,
      "ret3y": 3.13
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0958,
      "ret1w": -0.03,
      "ret1m": -0.15,
      "ret3m": 1.06,
      "ret6m": -6.42,
      "ret1y": -9.23,
      "ret2y": -7.42,
      "ret3y": -1.15
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.2007,
      "ret1w": -0.1,
      "ret1m": -0.1,
      "ret3m": -0.19,
      "ret6m": -0.59,
      "ret1y": -2.22,
      "ret2y": 0.63,
      "ret3y": 8.9
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1219,
      "ret1w": 0.11,
      "ret1m": 0.24,
      "ret3m": 0.74,
      "ret6m": -1.23,
      "ret1y": -3.61,
      "ret2y": 0.82,
      "ret3y": 6.51
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1937,
      "ret1w": 0.11,
      "ret1m": 0.25,
      "ret3m": 0.78,
      "ret6m": -1.13,
      "ret1y": -3.41,
      "ret2y": 1.23,
      "ret3y": 7.41
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.728,
      "ret1w": 5.11,
      "ret1m": -0.63,
      "ret3m": -1.31,
      "ret6m": -25.13,
      "ret1y": -35.83,
      "ret2y": 26.32,
      "ret3y": 62.71
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.732,
      "ret1w": 0.85,
      "ret1m": -2.73,
      "ret3m": -4.68,
      "ret6m": -7.36,
      "ret1y": -6.8,
      "ret2y": -0.92,
      "ret3y": 16.3
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.5939,
      "ret1w": -0.41,
      "ret1m": 0.38,
      "ret3m": -3.21,
      "ret6m": -10.89,
      "ret1y": -24.85,
      "ret2y": -9.19,
      "ret3y": 15.17
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.0408,
      "ret1w": 2.61,
      "ret1m": -1.66,
      "ret3m": -0.77,
      "ret6m": -13.37,
      "ret1y": -13.18,
      "ret2y": 1.38,
      "ret3y": 17.59
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.9263,
      "ret1w": -0.31,
      "ret1m": 0.14,
      "ret3m": 0.98,
      "ret6m": 0.22,
      "ret1y": -1.95,
      "ret2y": -4.93,
      "ret3y": -2.62
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.0491,
      "ret1w": 1.58,
      "ret1m": -2.36,
      "ret3m": -6.85,
      "ret6m": -20.13,
      "ret1y": -29.48,
      "ret2y": 7.51,
      "ret3y": 31.28
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.068,
      "ret1w": 0.54,
      "ret1m": -3.85,
      "ret3m": -6.33,
      "ret6m": -9.9,
      "ret1y": -12.63,
      "ret2y": -7.48,
      "ret3y": 0.37
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.751,
      "ret1w": 0.4,
      "ret1m": -1.05,
      "ret3m": 0.54,
      "ret6m": -18.28,
      "ret1y": -18.37,
      "ret2y": -29.35,
      "ret3y": -16.65
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.0834,
      "ret1w": 2.35,
      "ret1m": -2.08,
      "ret3m": -4.7,
      "ret6m": -25.54,
      "ret1y": -34.61,
      "ret2y": 22.82,
      "ret3y": 76.11
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.3328,
      "ret1w": -0.05,
      "ret1m": -8.22,
      "ret3m": -8.2,
      "ret6m": -16.44,
      "ret1y": -10.41,
      "ret2y": 3.7,
      "ret3y": 35.35
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4314,
      "ret1w": 0.56,
      "ret1m": -4.2,
      "ret3m": -6.16,
      "ret6m": -17.2,
      "ret1y": -18.31,
      "ret2y": 2.08,
      "ret3y": 27.53
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.0837,
      "ret1w": 0.07,
      "ret1m": -4.36,
      "ret3m": -6.08,
      "ret6m": -16.02,
      "ret1y": -21.31,
      "ret2y": -4.9,
      "ret3y": 10.75
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.282,
      "ret1w": 0.47,
      "ret1m": -0.54,
      "ret3m": -1.08,
      "ret6m": 2.07,
      "ret1y": -3.68,
      "ret2y": 5.95,
      "ret3y": -7.3
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.735,
      "ret1w": -1.64,
      "ret1m": -4.57,
      "ret3m": -5.5,
      "ret6m": -15.65,
      "ret1y": -16.87,
      "ret2y": -19.53,
      "ret3y": 21.61
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.0035,
      "ret1w": 1.7,
      "ret1m": -0.74,
      "ret3m": -3.27,
      "ret6m": -18.59,
      "ret1y": -28.2,
      "ret2y": 9.82,
      "ret3y": 22.47
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0169,
      "ret1w": 0.03,
      "ret1m": 0.21,
      "ret3m": 0.41,
      "ret6m": 0.82,
      "ret1y": 1.29,
      "ret2y": 2.8,
      "ret3y": 3.37
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0045,
      "ret1w": 0.03,
      "ret1m": 0.2,
      "ret3m": 0.41,
      "ret6m": 0.85,
      "ret1y": 1.29,
      "ret2y": 2.85,
      "ret3y": 3.53
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.2,
      "ret1w": -0.08,
      "ret1m": -0.08,
      "ret3m": 1.44,
      "ret6m": -12.98,
      "ret1y": -23.71,
      "ret2y": -14.83,
      "ret3y": -1.07
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.225,
      "ret1w": 0.18,
      "ret1m": 0.41,
      "ret3m": 2.02,
      "ret6m": -19.12,
      "ret1y": -28.98,
      "ret2y": -16.67,
      "ret3y": 5.75
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3927,
      "ret1w": 0.59,
      "ret1m": -0.11,
      "ret3m": 0.68,
      "ret6m": -14.2,
      "ret1y": -20.49,
      "ret2y": -8.74,
      "ret3y": 32.01
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数C",
      "type": "指数型",
      "nav": 1.825,
      "ret1w": 0.18,
      "ret1m": -0.24,
      "ret3m": 1.28,
      "ret6m": -13.04,
      "ret1y": -18.92,
      "ret2y": -7.03,
      "ret3y": 7.3
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数A",
      "type": "指数型",
      "nav": 1.8795,
      "ret1w": 0.19,
      "ret1m": -0.23,
      "ret3m": 1.31,
      "ret6m": -12.95,
      "ret1y": -18.76,
      "ret2y": -6.65,
      "ret3y": 8.17
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.704,
      "ret1w": -0.37,
      "ret1m": 0.09,
      "ret3m": 3.93,
      "ret6m": -13.81,
      "ret1y": -23.02,
      "ret2y": -7.36,
      "ret3y": 12.94
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.574,
      "ret1w": -0.06,
      "ret1m": -0.62,
      "ret3m": 0.34,
      "ret6m": -9.83,
      "ret1y": -17.42,
      "ret2y": -10.96,
      "ret3y": 4.54
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4489,
      "ret1w": -0.46,
      "ret1m": -0.2,
      "ret3m": 2.46,
      "ret6m": -6.88,
      "ret1y": -11.59,
      "ret2y": -2.4,
      "ret3y": 21.28
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4759,
      "ret1w": 0.07,
      "ret1m": -0.14,
      "ret3m": 2.66,
      "ret6m": -22.9,
      "ret1y": -35.52,
      "ret2y": -17.3,
      "ret3y": 8.5
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.9823,
      "ret1w": -0.12,
      "ret1m": -0.19,
      "ret3m": -0.83,
      "ret6m": -5.07,
      "ret1y": -4.77,
      "ret2y": -9.68,
      "ret3y": 4.67
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4099,
      "ret1w": -1.0,
      "ret1m": -5.18,
      "ret3m": -5.6,
      "ret6m": -6.24,
      "ret1y": -4.3,
      "ret2y": 0.87,
      "ret3y": 22.53
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.0686,
      "ret1w": 1.94,
      "ret1m": -2.15,
      "ret3m": -3.3,
      "ret6m": -9.23,
      "ret1y": -12.56,
      "ret2y": -1.05,
      "ret3y": 8.32
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.1748,
      "ret1w": 0.24,
      "ret1m": 0.71,
      "ret3m": 1.21,
      "ret6m": -18.88,
      "ret1y": -30.38,
      "ret2y": -18.05,
      "ret3y": 3.64
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9461,
      "ret1w": -0.1,
      "ret1m": -0.33,
      "ret3m": -0.99,
      "ret6m": -17.74,
      "ret1y": -28.22,
      "ret2y": -13.79,
      "ret3y": 6.69
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9498,
      "ret1w": -0.08,
      "ret1m": -0.31,
      "ret3m": -0.97,
      "ret6m": -17.58,
      "ret1y": -27.96,
      "ret2y": -13.69,
      "ret3y": 6.42
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2079,
      "ret1w": -0.02,
      "ret1m": 0.3,
      "ret3m": 0.63,
      "ret6m": -12.63,
      "ret1y": -23.43,
      "ret2y": -10.13,
      "ret3y": 6.12
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.237,
      "ret1w": -0.01,
      "ret1m": 0.31,
      "ret3m": 0.67,
      "ret6m": -12.54,
      "ret1y": -23.27,
      "ret2y": -9.77,
      "ret3y": 6.99
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.7433,
      "ret1w": 0.09,
      "ret1m": -0.03,
      "ret3m": 9.21,
      "ret6m": -12.8,
      "ret1y": -28.71,
      "ret2y": -6.0,
      "ret3y": 21.11
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1529,
      "ret1w": -0.01,
      "ret1m": -0.16,
      "ret3m": 0.25,
      "ret6m": -0.83,
      "ret1y": -1.6,
      "ret2y": 0.51,
      "ret3y": 3.67
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1736,
      "ret1w": -0.01,
      "ret1m": -0.15,
      "ret3m": 0.27,
      "ret6m": -0.75,
      "ret1y": -1.45,
      "ret2y": 0.81,
      "ret3y": 4.3
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0897,
      "ret1w": 0.0,
      "ret1m": 0.03,
      "ret3m": 0.24,
      "ret6m": 0.41,
      "ret1y": 0.83,
      "ret2y": 1.88,
      "ret3y": 3.01
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4116,
      "ret1w": -0.01,
      "ret1m": 0.01,
      "ret3m": 0.17,
      "ret6m": 0.16,
      "ret1y": 0.27,
      "ret2y": 0.59,
      "ret3y": 3.06
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4656,
      "ret1w": -0.01,
      "ret1m": 0.01,
      "ret3m": 0.21,
      "ret6m": 0.26,
      "ret1y": 0.47,
      "ret2y": 1.0,
      "ret3y": 3.88
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.8267,
      "ret1w": 0.19,
      "ret1m": -0.83,
      "ret3m": 1.66,
      "ret6m": -14.07,
      "ret1y": -17.19,
      "ret2y": 4.6,
      "ret3y": 27.63
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9661,
      "ret1w": 0.09,
      "ret1m": -1.7,
      "ret3m": 1.74,
      "ret6m": -21.14,
      "ret1y": -24.76,
      "ret2y": -15.25,
      "ret3y": 1.31
    }
  ],
  "fundHistories": {
    "671030": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 4.0795
      },
      {
        "date": "2026-12-17",
        "nav": 4.0968
      }
    ],
    "580008": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.7236
      },
      {
        "date": "2026-12-17",
        "nav": 2.7513
      }
    ],
    "540010": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 3.5287
      },
      {
        "date": "2026-12-17",
        "nav": 3.582
      }
    ],
    "540009": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.805
      },
      {
        "date": "2026-12-17",
        "nav": 0.8
      }
    ],
    "540008": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.8406
      },
      {
        "date": "2026-12-17",
        "nav": 1.8039
      }
    ],
    "540007": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.4959
      },
      {
        "date": "2026-12-17",
        "nav": 2.4804
      }
    ],
    "540006": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 5.2921
      },
      {
        "date": "2026-12-17",
        "nav": 5.2691
      }
    ],
    "519975": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.66
      },
      {
        "date": "2026-12-17",
        "nav": 1.666
      }
    ],
    "519965": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.1155
      },
      {
        "date": "2026-12-17",
        "nav": 1.1182
      }
    ],
    "519935": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.496
      },
      {
        "date": "2026-12-17",
        "nav": 2.51
      }
    ],
    "519714": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.218
      },
      {
        "date": "2026-12-17",
        "nav": 1.21
      }
    ],
    "519673": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.106
      },
      {
        "date": "2026-12-17",
        "nav": 2.13
      }
    ],
    "519606": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.3623
      },
      {
        "date": "2026-12-17",
        "nav": 1.3395
      }
    ],
    "519193": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.9313
      },
      {
        "date": "2026-12-17",
        "nav": 1.9183
      }
    ],
    "501219": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.418
      },
      {
        "date": "2026-12-17",
        "nav": 1.4226
      }
    ],
    "501201": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.4359
      },
      {
        "date": "2026-12-17",
        "nav": 1.4434
      }
    ],
    "450009": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.6452
      },
      {
        "date": "2026-12-17",
        "nav": 2.6416
      }
    ],
    "399011": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.902
      },
      {
        "date": "2026-12-17",
        "nav": 0.896
      }
    ],
    "376510": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.5029
      },
      {
        "date": "2026-12-17",
        "nav": 2.488
      }
    ],
    "360001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.1891
      },
      {
        "date": "2026-12-17",
        "nav": 1.1898
      }
    ],
    "970185": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.981
      },
      {
        "date": "2026-12-17",
        "nav": 0.9825
      }
    ],
    "970184": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.0448
      },
      {
        "date": "2026-12-17",
        "nav": 1.0463
      }
    ],
    "970121": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.0257
      },
      {
        "date": "2026-12-17",
        "nav": 1.0252
      }
    ],
    "970119": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.0021
      },
      {
        "date": "2026-12-17",
        "nav": 1.0016
      }
    ],
    "970069": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.7113
      },
      {
        "date": "2026-12-17",
        "nav": 0.7058
      }
    ],
    "970067": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.7303
      },
      {
        "date": "2026-12-17",
        "nav": 0.7247
      }
    ],
    "959991": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.9835
      },
      {
        "date": "2026-12-17",
        "nav": 2.0021
      }
    ],
    "952099": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.2678
      },
      {
        "date": "2026-12-17",
        "nav": 2.2658
      }
    ],
    "952035": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.6917
      },
      {
        "date": "2026-12-17",
        "nav": 0.6956
      }
    ],
    "952004": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 3.8432
      },
      {
        "date": "2026-12-17",
        "nav": 3.865
      }
    ],
    "881007": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.4433
      },
      {
        "date": "2026-12-17",
        "nav": 0.4412
      }
    ],
    "880007": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.4523
      },
      {
        "date": "2026-12-17",
        "nav": 0.4502
      }
    ],
    "770001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.2611
      },
      {
        "date": "2026-12-17",
        "nav": 1.2616
      }
    ],
    "762001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.0774
      },
      {
        "date": "2026-12-17",
        "nav": 1.07
      }
    ],
    "750005": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.17
      },
      {
        "date": "2026-12-17",
        "nav": 1.1664
      }
    ],
    "750001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.7282
      },
      {
        "date": "2026-12-17",
        "nav": 2.7441
      }
    ],
    "740001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 2.208
      },
      {
        "date": "2026-12-17",
        "nav": 2.215
      }
    ],
    "730002": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 1.6003
      },
      {
        "date": "2026-12-17",
        "nav": 1.5887
      }
    ],
    "730001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 0.5069
      },
      {
        "date": "2026-12-17",
        "nav": 0.5098
      }
    ],
    "720001": [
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
      },
      {
        "date": "2026-12-16",
        "nav": 8.817
      },
      {
        "date": "2026-12-17",
        "nav": 8.958
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": -0.14,
      "nav": 4.0968,
      "price": 4.0968,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": -0.06,
      "nav": 2.7513,
      "price": 2.7513,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": -0.25,
      "nav": 3.582,
      "price": 3.582,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": 0.06,
      "nav": 0.8,
      "price": 0.8,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": -0.08,
      "nav": 1.8039,
      "price": 1.8039,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": -0.04,
      "nav": 2.4804,
      "price": 2.4804,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": -0.03,
      "nav": 5.2691,
      "price": 5.2691,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": -0.1,
      "nav": 1.666,
      "price": 1.666,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": -0.01,
      "nav": 1.1182,
      "price": 1.1182,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": -0.09,
      "nav": 2.51,
      "price": 2.51,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": 0.09,
      "nav": 1.21,
      "price": 1.21,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": -0.03,
      "nav": 2.13,
      "price": 2.13,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": 0.16,
      "nav": 1.3395,
      "price": 1.3395,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": 0.08,
      "nav": 1.9183,
      "price": 1.9183,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": -0.04,
      "nav": 1.4226,
      "price": 1.4226,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": -0.04,
      "nav": 1.4434,
      "price": 1.4434,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": 0.0,
      "nav": 2.6416,
      "price": 2.6416,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": 0.1,
      "nav": 0.896,
      "price": 0.896,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": 0.04,
      "nav": 2.488,
      "price": 2.488,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": 0.0,
      "nav": 1.1898,
      "price": 1.1898,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 4.12,
      "sharpe": -2.48,
      "calmar": -2.48
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 1.91,
      "sharpe": -7.25,
      "calmar": -7.25
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 7.63,
      "sharpe": -4.62,
      "calmar": -4.62
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 1.81,
      "sharpe": 3.48,
      "calmar": 3.48
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 2.39,
      "sharpe": -4.0,
      "calmar": -4.0
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 1.14,
      "sharpe": -2.81,
      "calmar": -2.81
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.95,
      "sharpe": 0.02,
      "calmar": 0.02
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 3.03,
      "sharpe": -3.24,
      "calmar": -3.24
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 0.35,
      "sharpe": -4.41,
      "calmar": -4.41
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 2.61,
      "sharpe": -5.23,
      "calmar": -5.23
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 2.56,
      "sharpe": 2.81,
      "calmar": 2.81
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 0.92,
      "sharpe": -0.56,
      "calmar": -0.56
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 4.77,
      "sharpe": -6.17,
      "calmar": -6.17
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 2.43,
      "sharpe": 0.65,
      "calmar": 0.65
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 1.08,
      "sharpe": -3.77,
      "calmar": -3.77
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 1.14,
      "sharpe": -9.53,
      "calmar": -9.53
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.09,
      "sharpe": 0.71,
      "calmar": 0.71
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 3.12,
      "sharpe": 0.71,
      "calmar": 0.71
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 1.24,
      "sharpe": 1.82,
      "calmar": 1.82
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 0.08,
      "sharpe": -1.86,
      "calmar": -1.86
    }
  ],
  "news": [
    {
      "title": "[根据海关总署的数据，前11个月集成电路进口金额增长58.4%，但进口数量仅增长6.2%。]时隔5年，中国进口增速再次反超出口。海关总署近日公布的数据显示，2026年前11个月，中国货物贸易进出口总额同比增长20.8%。其中，进口增长24.6%，出口增长18.1%，进口增速比出口快了6.5个百分点。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:02",
      "impact": "neutral"
    },
    {
      "title": "据河北日报消息，12月15日，河北省政府新闻办举行开局起步“十五五”系列主题新闻发布会省教育厅专场。从会上获悉，“十五五”期间，河北加强高水平大学和高水平学科建设，实施新一轮“双一流”建设行动。其中，将支持疏解高校雄安校区和省属骨干大学优势学科，聚焦“双一流”建设目标，加快提升建设水平。支持若干“双一流”后备学科建设，提升服务支撑区域发展能力。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:45",
      "impact": "neutral"
    },
    {
      "title": "12月17日，国家发展改革委、国家能源局发布《关于核发核电零碳电力证书的通知》（以下简称《通知》），自2027年起向核电核发零碳电力证书。核电的零碳环境属性，在国家层面有了统一凭证。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:38",
      "impact": "neutral"
    },
    {
      "title": "人民财讯12月17日电，据江西日报，12月17日，江西省委书记尹弘主持召开省委财经委员会第三十次会议，听取江西省今年以来经济运行情况汇报，研究明年经济工作目标任务。尹弘强调，要全力以赴稳住投资，统筹抓好存量项目和增量项目，加快推进“六张网”建设，加强项目谋划储备，推动项目尽早开工、尽快建设。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:31",
      "impact": "neutral"
    },
    {
      "title": "并购重组是支持经济转型升级、实现高质量发展的重要市场工具，日益发挥着优化资源配置、促进产业协同、助力科技创新的关键作用。记者从日前举行的2026年并购金融大会上获悉，自2024年9月“并购六条”发布以来，上海上市公司已完成并购重组71单，交易总金额达3076亿元，一批标杆案例相继落地，政策红利充分释放，市场规模领跑全国。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:16",
      "impact": "neutral"
    },
    {
      "title": "人民财讯12月17日电，12月17日，生态环境部部长黄润秋主持召开部务会议，审议并原则通过《排污单位自行监测管理办法》《生态环境监测技术服务机构管理办法》。会议强调，要聚焦生态环境监测行业突出问题，进一步加强生态环境监测技术服务机构管理，规范监测行为、强化质量管理、引导良性发展，切实保障生态环境监测工作有序开展。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:41",
      "impact": "neutral"
    },
    {
      "title": "针对近日媒体反映的黑龙江省哈尔滨市屠宰销售濒死猪肉问题，国务院食安办高度重视，已对该起事件查处挂牌督办，责成黑龙江省彻查屠宰销售濒死猪肉违法违规行为，依法严惩重处，严肃追责问责，切实维护人民群众饮食安全。农业农村部、市场监管总局已组成工作组第一时间赴当地督促指导。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "20:01",
      "impact": "neutral"
    },
    {
      "title": "2026年12月18日，海南自贸港即将迎来全岛封关运作一年。在今天的新闻发布会上，一连串数字，勾勒出这个“周岁”自贸港的全新面貌——封关以来截至11月30日，新增企业、新增外资企业同比分别增长46.4%、22.3%；同期进出境旅客增长19.8%，其中免签入境旅客增长32.9%。今年前11个月，货物贸易、服务贸易进出口总额分别增长40.5%、12.8%。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:21",
      "impact": "neutral"
    },
    {
      "title": "12月17日上午，国家防灾减灾救灾委员会办公室、应急管理部继续组织交通运输部、中国气象局、国家能源局等部门以及湖北、湖南、安徽等省份专题会商。按照国家防灾减灾救灾委员会副主任、应急管理部部长张成中安排，综合研判新一轮大范围雨雪冰冻天气形势，调度部署防范应对工作。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:55",
      "impact": "neutral"
    },
    {
      "title": "1、苏州用电破纪录12月16日11时10分，苏州电网冬季最高用电负荷冲到3003.2万千瓦，创历史新高，较冬季历史最高负荷增长1.47%。目前，苏州电网运行平稳电力供应有序。强冷空气是这波负荷的推手。苏州持续低温雨雪冰冻，居民采暖、工商业供暖用电需求快速攀升，采暖及供暖用电占总负荷比重明显提升。低温天气拉动负荷走高，叠加工业生产持续向好，共同把负荷推上了新高。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:17",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 49,
    "label": "中性",
    "upDownRatio": "2,930/1,534",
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
