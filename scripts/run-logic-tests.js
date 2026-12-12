#!/usr/bin/env node
/* Chạy test logic của một bước prototype; check-prototype.py gọi script này, không cần chạy tay.
   node scripts/run-logic-tests.js design/features/<ID>/prototype/tests/<step-slug>.test.js
   File test: module.exports = { logic: ["common.js", "<step-slug>.js"], cases: [...] }
   - logic: file trong prototype/assets/logic/, nạp theo thứ tự; file sau nối vào đối tượng của file trước.
   - case: { code, spec, name, fn, args, path, expect } hoặc { code, spec, name, get, expect }
     code  mã nghiệp vụ; spec  con số nguyên văn trong hàng có mã đó ở mục Logic & Rules của spec
     fn + args  gọi hàm; path  lấy một trường của kết quả ("a.b"); get  đọc hằng số.
   In ra JSON: mỗi case { code, spec, name, ok, got, expect, error }. Chỉ dùng thư viện chuẩn của Node. */
"use strict";
var path = require("path");

var testFile = path.resolve(process.argv[2] || "");
var suite = require(testFile);
var logicDir = path.join(path.dirname(testFile), "..", "assets", "logic");
var L = null;
(suite.logic || []).forEach(function (f) { L = require(path.join(logicDir, f)); });

function pick(obj, p) {
  return String(p || "").split(".").filter(Boolean).reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
}
var out = (suite.cases || []).map(function (c) {
  var r = { code: c.code, spec: c.spec, name: c.name, expect: c.expect };
  try {
    var got;
    if (c.get) got = L[c.get];
    else if (typeof L[c.fn] !== "function") throw new Error("logic không có hàm " + c.fn);
    else got = pick(L[c.fn].apply(L, c.args || []), c.path);
    r.got = got;
    r.ok = JSON.stringify(got) === JSON.stringify(c.expect);
  } catch (e) {
    r.ok = false;
    r.error = String(e && e.message || e);
  }
  return r;
});
process.stdout.write(JSON.stringify(out));
