# 数据分布模块 API 接口规范

## 基础信息

- **基础路径**: `/api/data-distribution`
- **数据格式**: JSON
- **字符编码**: UTF-8
- **认证方式**: Bearer Token (在请求头中添加 `Authorization: Bearer {token}`)

## 通用响应格式

### 成功响应

```json
{
  "code": 200,
  "message": "success",
  "data": {
    // 业务数据
  },
  "timestamp": 1640000000000
}
```

### 错误响应

```json
{
  "code": 400,
  "message": "错误信息",
  "data": null,
  "timestamp": 1640000000000
}
```

### HTTP状态码

- `200`: 成功
- `400`: 请求参数错误
- `401`: 未授权
- `403`: 无权限
- `404`: 资源不存在
- `500`: 服务器内部错误

---

## 1. 数据分布接口

### 1.1 获取安全视角数据分布

**接口**: `GET /api/data-distribution/security`

**请求参数**: 无

**响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "level": "核心数据",
      "color": "#B8123E",
      "fieldCount": 152,
      "percentage": 18,
      "position": "top",
      "systems": ["财务系统", "数据仓库"]
    },
    {
      "level": "重要数据",
      "color": "#FF8C42",
      "fieldCount": 280,
      "percentage": 33,
      "position": "top",
      "systems": ["核心业务系统", "理赔系统"]
    }
  ]
}
```

**字段说明**:

| 字段 | 类型 | 说明 |
|------|------|------|
| level | String | 安全等级 |
| color | String | 显示颜色（HEX格式） |
| fieldCount | Integer | 字段数量 |
| percentage | Integer | 占比（百分比） |
| position | String | 位置（top/bottom） |
| systems | Array\<String\> | 关联系统列表 |

---

### 1.2 获取业务视角数据分布

**接口**: `GET /api/data-distribution/business`

**请求参数**: 无

**响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "category": "客户数据",
      "icon": "user",
      "color": "#722ED1",
      "fieldCount": 186,
      "percentage": 20,
      "systems": ["CRM系统"]
    }
  ]
}
```

**字段说明**:

| 字段 | 类型 | 说明 |
|------|------|------|
| category | String | 业务分类 |
| icon | String | 图标名称 |
| color | String | 显示颜色 |
| fieldCount | Integer | 字段数量 |
| percentage | Integer | 占比 |
| systems | Array\<String\> | 关联系统列表 |

---

### 1.3 获取属主视角数据分布

**接口**: `GET /api/data-distribution/owner`

**请求参数**: 无

**响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "owner": "团险事业部",
      "icon": "bank",
      "color": "#597EF7",
      "fieldCount": 168,
      "tableCount": 28,
      "systems": ["团险核心系统", "团险管理系统"]
    }
  ]
}
```

**字段说明**:

| 字段 | 类型 | 说明 |
|------|------|------|
| owner | String | 数据属主 |
| icon | String | 图标名称 |
| color | String | 显示颜色 |
| fieldCount | Integer | 字段数量 |
| tableCount | Integer | 表数量 |
| systems | Array\<String\> | 关联系统列表 |

---

### 1.4 获取数据目录视角数据分布

**接口**: `GET /api/data-distribution/catalog`

**请求参数**: 无

**响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "category": "基础数据",
      "icon": "database",
      "color": "#1890FF",
      "fieldCount": 312,
      "tableCount": 45,
      "systems": ["CRM系统", "保单系统"]
    }
  ]
}
```

---

## 2. 详情接口

### 2.1 获取详细数据

**接口**: `GET /api/data-distribution/detail`

**请求参数**:

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| view | String | 是 | 视角类型：security/business/owner/catalog |
| category | String | 是 | 分类名称 |

**示例**: `/api/data-distribution/detail?view=security&category=核心数据`

**响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "systems": [
      {
        "system": "财务系统",
        "tableCount": 8,
        "fieldCount": 52,
        "tables": [
          {
            "system": "财务系统",
            "table": "account_balance",
            "tableCnName": "账户余额表",
            "fields": [
              {
                "name": "account_id",
                "cnName": "账户ID",
                "classification": "核心数据",
                "displayAttr": "账户标识",
                "dataOwner": "财务部"
              }
            ]
          }
        ]
      }
    ]
  }
}
```

**字段说明**:

| 字段 | 类型 | 说明 |
|------|------|------|
| systems | Array | 系统列表 |
| system | String | 系统名称 |
| tableCount | Integer | 表数量 |
| fieldCount | Integer | 字段数量 |
| tables | Array | 表列表 |
| table | String | 表名 |
| tableCnName | String | 表中文名 |
| fields | Array | 字段列表 |
| name | String | 字段名 |
| cnName | String | 字段中文名 |
| classification | String | 数据分类 |
| displayAttr | String | 显示属性 |
| dataOwner | String | 数据拥有者 |

---

## 3. 搜索接口

### 3.1 全局搜索

**接口**: `POST /api/data-distribution/search`

**请求头**: `Content-Type: application/json`

**请求体**:

```json
{
  "keyword": "customer",
  "searchTypes": ["table", "field", "metric", "tag"]
}
```

**参数说明**:

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| keyword | String | 是 | 搜索关键词 |
| searchTypes | Array\<String\> | 是 | 搜索类型：table/field/metric/tag |

**响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "tables": [
      {
        "table": "customer_info",
        "system": "CRM系统",
        "fieldCount": 15
      }
    ],
    "fields": [
      {
        "name": "customer_id",
        "table": "customer_info",
        "system": "CRM系统",
        "securityLevel": "核心数据",
        "businessCategory": "客户数据",
        "owner": "客户管理部"
      }
    ],
    "metrics": [
      {
        "name": "premium_income",
        "metricTheme": "业务经营",
        "metricCategory": "保费收入",
        "metricOwner": "营运部",
        "metricCnName": "总保费收入",
        "businessDefinition": "统计所有有效保单的保费总额",
        "calculationFormula": "SUM(premium_amount) WHERE policy_status = \"有效\""
      }
    ],
    "tags": [
      {
        "tagName": "高净值客户",
        "category": "客户标签",
        "applyCount": 1245,
        "systems": ["CRM系统"],
        "description": "资产超过500万的客户"
      }
    ]
  }
}
```

---

## 4. 数据血缘接口

### 4.1 获取数据血缘图

**接口**: `GET /api/data-distribution/lineage`

**请求参数**:

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| table | String | 是 | 表名 |
| field | String | 否 | 字段名 |

**示例**: `/api/data-distribution/lineage?table=customer_info&field=customer_id`

**响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "nodes": [
      {
        "id": "1",
        "type": "input",
        "position": {
          "x": 50,
          "y": 100
        },
        "data": {
          "label": "CRM系统\ncustomer_info",
          "system": "CRM系统",
          "table": "customer_info"
        }
      },
      {
        "id": "2",
        "type": "default",
        "position": {
          "x": 300,
          "y": 100
        },
        "data": {
          "label": "ODS层\nods_customer",
          "system": "ODS层",
          "table": "ods_customer"
        }
      }
    ],
    "edges": [
      {
        "id": "e1-2",
        "source": "1",
        "target": "2",
        "animated": true,
        "label": "ETL"
      }
    ]
  }
}
```

**字段说明**:

| 字段 | 类型 | 说明 |
|------|------|------|
| nodes | Array | 节点列表 |
| id | String | 节点ID |
| type | String | 节点类型：input/default/output |
| position | Object | 位置坐标 {x, y} |
| data | Object | 节点数据 |
| label | String | 显示标签 |
| system | String | 系统名称 |
| table | String | 表名 |
| edges | Array | 边列表 |
| source | String | 源节点ID |
| target | String | 目标节点ID |
| animated | Boolean | 是否动画 |

---

## 5. 标签接口

### 5.1 获取标签详情

**接口**: `GET /api/data-distribution/tags`

**请求参数**:

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| category | String | 否 | 标签分类（不传则返回所有） |

**示例**: `/api/data-distribution/tags?category=客户标签`

**响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "tagName": "高净值客户",
      "category": "客户标签",
      "applyCount": 1245,
      "systems": ["CRM系统"],
      "description": "资产超过500万的客户"
    }
  ]
}
```

---

## 6. 导出导入接口

### 6.1 导出数据

**接口**: `POST /api/data-distribution/export`

**请求头**: `Content-Type: application/json`

**请求体**:

```json
{
  "exportTypes": ["security", "catalog", "metrics", "tags"]
}
```

**参数说明**:

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| exportTypes | Array\<String\> | 是 | 导出类型：security/catalog/metrics/tags |

**响应**:

- **Content-Type**: `application/octet-stream` 或 `application/json`
- **Content-Disposition**: `attachment; filename="data_export_20240101120000.json"`
- **响应体**: 文件二进制流或JSON数据

**导出文件格式（JSON）**:

```json
{
  "security": [...],
  "catalog": [...],
  "metrics": [...],
  "tags": [...],
  "exportTime": "2024-01-01 12:00:00",
  "exportUser": "admin"
}
```

---

### 6.2 导入数据

**接口**: `POST /api/data-distribution/import`

**请求头**: `Content-Type: multipart/form-data`

**请求参数**:

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| file | File | 是 | 上传文件（支持JSON、Excel） |

**响应数据**:

```json
{
  "code": 200,
  "message": "导入成功",
  "data": {
    "success": true,
    "importCount": {
      "security": 4,
      "catalog": 4,
      "metrics": 2,
      "tags": 4
    },
    "errors": []
  }
}
```

**错误响应**:

```json
{
  "code": 400,
  "message": "导入失败",
  "data": {
    "success": false,
    "errors": [
      {
        "line": 10,
        "field": "fieldCount",
        "message": "字段数量必须为数字"
      }
    ]
  }
}
```

---

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未授权，Token无效或过期 |
| 403 | 无权限访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |
| 1001 | 数据库查询错误 |
| 1002 | 数据不存在 |
| 1003 | 文件上传失败 |
| 1004 | 文件格式错误 |
| 1005 | 导出失败 |
| 1006 | 导入失败 |

---

## 接口测试示例

### 使用 curl

```bash
# 获取安全视角数据
curl -X GET "http://localhost:8080/api/data-distribution/security" \
  -H "Authorization: Bearer your_token_here"

# 全局搜索
curl -X POST "http://localhost:8080/api/data-distribution/search" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your_token_here" \
  -d '{"keyword":"customer","searchTypes":["table","field"]}'

# 导出数据
curl -X POST "http://localhost:8080/api/data-distribution/export" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your_token_here" \
  -d '{"exportTypes":["security","catalog"]}' \
  -o export.json
```

### 使用 JavaScript (Axios)

```javascript
import axios from 'axios';

// 获取安全视角数据
const getSecurityData = async () => {
  const response = await axios.get('/api/data-distribution/security', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return response.data;
};

// 全局搜索
const searchData = async (keyword, searchTypes) => {
  const response = await axios.post('/api/data-distribution/search', {
    keyword,
    searchTypes
  }, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return response.data;
};
```

---

## 版本历史

| 版本 | 日期 | 说明 |
|------|------|------|
| 1.0.0 | 2024-01-01 | 初始版本 |

---

## 联系方式

- **技术支持**: tech-support@aia.com
- **文档维护**: data-governance@aia.com
