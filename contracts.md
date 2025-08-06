# عقود التكامل بين الواجهة الأمامية والخلفية

## 1. عقود API 

### 1.1 رفع الملف المالي
```
POST /api/upload-financial-file
Content-Type: multipart/form-data
Body: { file: Excel/CSV file }

Response: {
  "success": true,
  "file_id": "unique_file_id",
  "message": "تم رفع الملف بنجاح"
}
```

### 1.2 استخراج وتحليل البيانات المالية
```
POST /api/analyze-financial-data
Body: { 
  "file_id": "unique_file_id",
  "analysis_type": "complete" // complete, ratios_only, charts_only
}

Response: {
  "success": true,
  "data": {
    "balanceSheet": { /* بيانات الميزانية العمومية */ },
    "incomeStatement": { /* بيانات قائمة الدخل */ },
    "cashFlowStatement": { /* بيانات قائمة التدفقات النقدية */ },
    "ratios": { /* النسب المالية المحسوبة */ },
    "trends": { /* بيانات الاتجاهات */ }
  },
  "charts": { /* بيانات الرسوم البيانية */ }
}
```

### 1.3 الحصول على النسب المالية
```
GET /api/financial-ratios/{file_id}

Response: {
  "liquidity": {
    "currentRatio": 1.73,
    "quickRatio": 1.02,
    "cashRatio": 0.36
  },
  "profitability": {
    "grossProfitMargin": 40.0,
    "operatingProfitMargin": 10.8,
    "netProfitMargin": 6.1,
    "returnOnAssets": 4.9,
    "returnOnEquity": 7.4
  },
  // ... المزيد من النسب
}
```

### 1.4 الحصول على بيانات الرسوم البيانية
```
GET /api/chart-data/{file_id}

Response: {
  "revenueByQuarter": {
    "labels": ["Q1 2024", "Q2 2024", "Q3 2024", "Q4 2024"],
    "data": [280000, 310000, 320000, 290000]
  },
  "expenseBreakdown": {
    "labels": ["تكلفة البضائع المباعة", "المصاريف التشغيلية", "الفوائد", "الضرائب"],
    "data": [720000, 350000, 25000, 31500]
  },
  // ... المزيد من بيانات الرسوم البيانية
}
```

## 2. البيانات المُصممة في mock.js التي ستُستبدل

### 2.1 بيانات الميزانية العمومية
- الأصول المتداولة وغير المتداولة
- الخصوم المتداولة وغير المتداولة  
- حقوق الملكية

### 2.2 بيانات قائمة الدخل
- الإيرادات وتكلفة البضائع المباعة
- المصروفات التشغيلية والإدارية
- صافي الربح والخسارة

### 2.3 النسب المالية المحسوبة
- نسب السيولة (التداول، السريعة، النقد)
- نسب الربحية (هامش الربح، العائد على الأصول، العائد على حقوق الملكية)
- نسب الكفاءة (معدل دوران الأصول، المخزون، الذمم)
- نسب الرافعة المالية (الدين إلى الأصول، الدين إلى حقوق الملكية)

## 3. تطبيق الخلفية - المطلوب تنفيذه

### 3.1 معالجة ملفات Excel
- استخدام مكتبة `pandas` و `openpyxl` لقراءة ملفات Excel
- التعرف التلقائي على هيكل البيانات (الميزانية، قائمة الدخل، التدفقات النقدية)
- استخراج البيانات وتنظيفها

### 3.2 حسابات التحليل المالي
- حساب جميع النسب المالية الأساسية
- تحليل الاتجاهات الزمنية
- مقارنة الأداء مع معايير الصناعة

### 3.3 إنشاء بيانات الرسوم البيانية
- تحضير البيانات للرسوم البيانية المختلفة
- حساب النسب المئوية والتوزيعات
- إنشاء بيانات الاتجاهات الزمنية

### 3.4 تخزين البيانات
- حفظ الملفات المرفوعة مؤقتاً
- تخزين البيانات المُحللة في MongoDB
- ربط البيانات بمعرف فريد

## 4. تكامل الواجهة الأمامية والخلفية

### 4.1 تحديثات مطلوبة في UploadPage.jsx
```javascript
// استبدال معالجة الملف الحالية بـ API call فعلي
const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch(`${API}/upload-financial-file`, {
    method: 'POST',
    body: formData
  });
  
  const result = await response.json();
  if (result.success) {
    // تحليل البيانات
    analyzeData(result.file_id);
  }
};
```

### 4.2 تحديثات مطلوبة في AnalysisPage.jsx
```javascript
// استبدال البيانات الثابتة بـ API call
useEffect(() => {
  if (fileId) {
    fetchFinancialAnalysis(fileId);
  }
}, [fileId]);

const fetchFinancialAnalysis = async (fileId) => {
  const response = await fetch(`${API}/analyze-financial-data`, {
    method: 'POST',
    body: JSON.stringify({ file_id: fileId, analysis_type: 'complete' }),
    headers: { 'Content-Type': 'application/json' }
  });
  
  const data = await response.json();
  setFinancialData(data.data);
};
```

### 4.3 تحديثات مطلوبة في ChartsPage.jsx
```javascript
// استبدال بيانات الرسوم البيانية الثابتة بـ API call
useEffect(() => {
  if (fileId) {
    fetchChartData(fileId);
  }
}, [fileId]);

const fetchChartData = async (fileId) => {
  const response = await fetch(`${API}/chart-data/${fileId}`);
  const data = await response.json();
  setChartData(data);
};
```

## 5. المكتبات المطلوبة للخلفية

```bash
# معالجة ملفات Excel
pip install pandas openpyxl xlrd

# حسابات مالية
pip install numpy scipy

# معالجة التواريخ
pip install python-dateutil

# التحقق من صحة البيانات
pip install pydantic-extra-types
```

## 6. هيكل قاعدة البيانات المطلوبة

### Collection: financial_files
```json
{
  "file_id": "unique_id",
  "original_filename": "Financial_Data.xlsx",
  "uploaded_at": "2024-08-06T05:37:00Z",
  "file_path": "/uploads/unique_id.xlsx",
  "status": "processed", // uploaded, processing, processed, error
  "analysis_data": {
    "balanceSheet": { /* بيانات الميزانية */ },
    "incomeStatement": { /* بيانات قائمة الدخل */ },
    "cashFlowStatement": { /* بيانات التدفقات النقدية */ },
    "ratios": { /* النسب المحسوبة */ },
    "trends": { /* بيانات الاتجاهات */ }
  },
  "charts_data": { /* بيانات الرسوم البيانية */ }
}
```

هذا المستند سيكون الدليل الشامل لتطوير الخلفية وتكامل النظام بالكامل.