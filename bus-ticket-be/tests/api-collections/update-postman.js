const fs = require('fs');

const envPath = 'Bus Ticket Local.postman_environment.json';
const collPath = 'Bus Ticket System API.postman_collection.json';

const env = JSON.parse(fs.readFileSync(envPath, 'utf8'));
const coll = JSON.parse(fs.readFileSync(collPath, 'utf8'));

// 1. Update Environment Variables
const updates = [
  { key: 'adminToken', value: '', type: 'secret' },
  { key: 'staffToken', value: '', type: 'secret' },
  { key: 'driverToken', value: '', type: 'secret' },
  { key: 'customerToken', value: '', type: 'secret' },
  { key: 'stationId', value: '', type: 'default' },
  { key: 'pickupPointId', value: '', type: 'default' },
  { key: 'dropoffPointId', value: '', type: 'default' },
  { key: 'busId', value: '', type: 'default' },
  { key: 'busSleeperId', value: '', type: 'default' },
  { key: 'busLimousineId', value: '', type: 'default' },
  { key: 'busSeatId', value: '', type: 'default' },
  { key: 'adminEmail', value: 'admin@test.com', type: 'default' },
  { key: 'staffEmail', value: 'staff@test.com', type: 'default' },
  { key: 'driverEmail', value: 'driver@test.com', type: 'default' },
  { key: 'customerEmail', value: 'customer1@test.com', type: 'default' },
  { key: 'testPassword', value: '123456', type: 'default' }
];

updates.forEach(upd => {
  const existing = env.values.find(v => v.key === upd.key);
  if (existing) {
    existing.value = upd.value;
  } else {
    env.values.push({ ...upd, enabled: true });
  }
});

// Helper to create auth requests
function createAuthReq(name, emailVar, tokenVar) {
  return {
    name,
    event: [
      {
        listen: 'test',
        script: {
          exec: [
            "pm.test(\"Status is success\", function () {",
            "    var jsonData = pm.response.json();",
            "    pm.expect(jsonData.status).to.eql(\"success\");",
            "});",
            "pm.test(\"Save token\", function () {",
            "    var jsonData = pm.response.json();",
            "    if(jsonData.data && jsonData.data.token) {",
            "        pm.environment.set(\"" + tokenVar + "\", jsonData.data.token);",
            "    }",
            "});"
          ],
          type: 'text/javascript'
        }
      }
    ],
    request: {
      method: 'POST',
      header: [],
      body: {
        mode: 'raw',
        raw: JSON.stringify({ email: `{{${emailVar}}}`, password: "{{testPassword}}" }, null, 2),
        options: { raw: { language: 'json' } }
      },
      url: {
        raw: "{{baseUrl}}/api/v1/auth/login",
        host: ["{{baseUrl}}"],
        path: ["api", "v1", "auth", "login"]
      }
    },
    response: []
  };
}

// ==========================================
// 2. Update Folder BT-STATION-001
// ==========================================
let stationFolder = coll.item.find(i => i.name === 'BT-STATION-001');
if (!stationFolder) {
  stationFolder = { name: 'BT-STATION-001', item: [] };
  coll.item.push(stationFolder);
}

const stationReqs = [];
stationReqs.push(createAuthReq("1. Login Admin", "adminEmail", "adminToken"));
stationReqs.push(createAuthReq("2. Login Staff", "staffEmail", "staffToken"));
stationReqs.push(createAuthReq("3. Login Driver", "driverEmail", "driverToken"));
stationReqs.push(createAuthReq("4. Login Customer", "customerEmail", "customerToken"));

stationReqs.push({
  name: "5. Create Station Success",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 200/201\", function () { pm.response.to.be.success; });",
        "pm.test(\"Status is success\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    pm.expect(jsonData.data.active).to.be.true;",
        "    if(jsonData.data.id) pm.environment.set(\"stationId\", jsonData.data.id);",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BXMD",
        name: "Bến xe Miền Đông",
        address: "292 Đinh Bộ Lĩnh, P.26, Q.Bình Thạnh, TP.HCM",
        province: "TP.HCM",
        latitude: 10.8115,
        longitude: 106.7118
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/stations", host: ["{{baseUrl}}"], path: ["api", "v1", "stations"] }
  }
});

stationReqs.push({
  name: "6. Create Station Duplicate Code",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status is error\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"error\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BXMD",
        name: "Bến xe Miền Đông 2",
        address: "Some Address",
        province: "TP.HCM",
        latitude: 10.0,
        longitude: 106.0
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/stations", host: ["{{baseUrl}}"], path: ["api", "v1", "stations"] }
  }
});

stationReqs.push({
  name: "7. List Stations",
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/stations?page=0&size=10", host: ["{{baseUrl}}"], path: ["api", "v1", "stations"], query: [{key: "page", value: "0"}, {key: "size", value: "10"}] }
  }
});

stationReqs.push({
  name: "8. Search Stations",
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/stations?keyword=Miền Đông", host: ["{{baseUrl}}"], path: ["api", "v1", "stations"], query: [{key: "keyword", value: "Miền Đông"}] }
  }
});

stationReqs.push({
  name: "9. Filter Stations By Province",
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/stations?province=TP.HCM", host: ["{{baseUrl}}"], path: ["api", "v1", "stations"], query: [{key: "province", value: "TP.HCM"}] }
  }
});

stationReqs.push({
  name: "10. Filter Stations By Active",
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/stations?active=true", host: ["{{baseUrl}}"], path: ["api", "v1", "stations"], query: [{key: "active", value: "true"}] }
  }
});

stationReqs.push({
  name: "11. Get Station Detail",
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/stations/{{stationId}}", host: ["{{baseUrl}}"], path: ["api", "v1", "stations", "{{stationId}}"] }
  }
});

stationReqs.push({
  name: "12. Update Station",
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "PUT",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        name: "Bến xe Miền Đông (Updated)",
        address: "292 Đinh Bộ Lĩnh, P.26",
        province: "TP.HCM",
        latitude: 10.8115,
        longitude: 106.7118
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/stations/{{stationId}}", host: ["{{baseUrl}}"], path: ["api", "v1", "stations", "{{stationId}}"] }
  }
});

stationReqs.push({
  name: "13. Invalid Latitude Validation",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status is error\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"error\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BXMD2",
        name: "Bến xe",
        address: "Address",
        province: "TP.HCM",
        latitude: 100.8115, // invalid
        longitude: 106.7118
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/stations", host: ["{{baseUrl}}"], path: ["api", "v1", "stations"] }
  }
});

stationReqs.push({
  name: "14. Invalid Longitude Validation",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status is error\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"error\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BXMD2",
        name: "Bến xe",
        address: "Address",
        province: "TP.HCM",
        latitude: 10.8115,
        longitude: 206.7118 // invalid
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/stations", host: ["{{baseUrl}}"], path: ["api", "v1", "stations"] }
  }
});

stationReqs.push({
  name: "15. Deactivate Station",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status is success\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    pm.expect(jsonData.data.active).to.be.false;",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "PATCH",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({ active: false }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/stations/{{stationId}}/status", host: ["{{baseUrl}}"], path: ["api", "v1", "stations", "{{stationId}}", "status"] }
  }
});

stationReqs.push({
  name: "16. Create Pickup Point",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status is success\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    if(jsonData.data.id) pm.environment.set(\"pickupPointId\", jsonData.data.id);",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        name: "Cổng số 1",
        address: "Cổng 1, Bến xe Miền Đông",
        description: "Điểm đón khách chính",
        latitude: 10.8115,
        longitude: 106.7118,
        displayOrder: 1
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/stations/{{stationId}}/pickup-points", host: ["{{baseUrl}}"], path: ["api", "v1", "stations", "{{stationId}}", "pickup-points"] }
  }
});

stationReqs.push({
  name: "17. Update Pickup Point",
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "PUT",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        name: "Cổng số 1 (Update)",
        address: "Cổng 1, Bến xe Miền Đông",
        description: "Điểm đón khách chính cập nhật",
        latitude: 10.8115,
        longitude: 106.7118,
        displayOrder: 1
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/pickup-points/{{pickupPointId}}", host: ["{{baseUrl}}"], path: ["api", "v1", "pickup-points", "{{pickupPointId}}"] }
  }
});

stationReqs.push({
  name: "18. Invalid Pickup Point Display Order",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status is error\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"error\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        name: "Cổng số 2",
        address: "Cổng 2",
        description: "Điểm đón phụ",
        latitude: 10.8115,
        longitude: 106.7118,
        displayOrder: -1 // invalid
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/stations/{{stationId}}/pickup-points", host: ["{{baseUrl}}"], path: ["api", "v1", "stations", "{{stationId}}", "pickup-points"] }
  }
});

stationReqs.push({
  name: "19. Deactivate Pickup Point",
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "PATCH",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({ active: false }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/pickup-points/{{pickupPointId}}/status", host: ["{{baseUrl}}"], path: ["api", "v1", "pickup-points", "{{pickupPointId}}", "status"] }
  }
});

stationReqs.push({
  name: "20. Create Dropoff Point",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status is success\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    if(jsonData.data.id) pm.environment.set(\"dropoffPointId\", jsonData.data.id);",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        name: "Bãi xe Trạm",
        address: "Bãi xe",
        description: "Điểm trả khách",
        latitude: 10.8115,
        longitude: 106.7118,
        displayOrder: 1
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/stations/{{stationId}}/dropoff-points", host: ["{{baseUrl}}"], path: ["api", "v1", "stations", "{{stationId}}", "dropoff-points"] }
  }
});

stationReqs.push({
  name: "21. Update Dropoff Point",
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "PUT",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        name: "Bãi xe Trạm (Update)",
        address: "Bãi xe",
        description: "Điểm trả khách update",
        latitude: 10.8115,
        longitude: 106.7118,
        displayOrder: 1
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/dropoff-points/{{dropoffPointId}}", host: ["{{baseUrl}}"], path: ["api", "v1", "dropoff-points", "{{dropoffPointId}}"] }
  }
});

stationReqs.push({
  name: "22. Deactivate Dropoff Point",
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "PATCH",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({ active: false }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/dropoff-points/{{dropoffPointId}}/status", host: ["{{baseUrl}}"], path: ["api", "v1", "dropoff-points", "{{dropoffPointId}}", "status"] }
  }
});

stationReqs.push({
  name: "23. Staff Can List Stations",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 200\", function () { pm.response.to.have.status(200); });"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{staffToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/stations?page=0&size=10", host: ["{{baseUrl}}"], path: ["api", "v1", "stations"], query: [{key: "page", value: "0"}, {key: "size", value: "10"}] }
  }
});

stationReqs.push({
  name: "24. Staff Cannot Create Station",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 403\", function () { pm.response.to.have.status(403); });"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{staffToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BXMD3",
        name: "Bến xe",
        address: "Address",
        province: "TP.HCM",
        latitude: 10.8115,
        longitude: 106.7118
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/stations", host: ["{{baseUrl}}"], path: ["api", "v1", "stations"] }
  }
});

stationReqs.push({
  name: "25. Driver Cannot Access Stations",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 403\", function () { pm.response.to.have.status(403); });"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{driverToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/stations?page=0&size=10", host: ["{{baseUrl}}"], path: ["api", "v1", "stations"], query: [{key: "page", value: "0"}, {key: "size", value: "10"}] }
  }
});

stationReqs.push({
  name: "26. Customer Cannot Access Stations",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 403\", function () { pm.response.to.have.status(403); });"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{customerToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/stations?page=0&size=10", host: ["{{baseUrl}}"], path: ["api", "v1", "stations"], query: [{key: "page", value: "0"}, {key: "size", value: "10"}] }
  }
});

stationReqs.push({
  name: "27. No Token Access",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 401\", function () { pm.response.to.have.status(401); });"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/stations?page=0&size=10", host: ["{{baseUrl}}"], path: ["api", "v1", "stations"], query: [{key: "page", value: "0"}, {key: "size", value: "10"}] }
  }
});

stationFolder.item = stationReqs;

// ==========================================
// 3. Update Folder BT-BUS-001
// ==========================================
let busFolder = coll.item.find(i => i.name === 'BT-BUS-001');
if (!busFolder) {
  busFolder = { name: 'BT-BUS-001', item: [] };
  coll.item.push(busFolder);
}

const busReqs = [];

busReqs.push(createAuthReq("1. Login Admin", "adminEmail", "adminToken"));
busReqs.push(createAuthReq("2. Login Staff", "staffEmail", "staffToken"));
busReqs.push(createAuthReq("3. Login Driver", "driverEmail", "driverToken"));
busReqs.push(createAuthReq("4. Login Customer", "customerEmail", "customerToken"));

busReqs.push({
  name: "5. Create Bus SEAT Success",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 201\", function () { pm.response.to.have.status(201); });",
        "pm.test(\"Status is success\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    pm.expect(jsonData.data.code).to.eql(\"BUS-SEAT-01\");",
        "    pm.expect(jsonData.data.active).to.be.true;",
        "    pm.expect(jsonData.data.busTypeLabel).to.eql(\"Xe ghế ngồi\");",
        "    if(jsonData.data.id) pm.environment.set(\"busId\", jsonData.data.id);",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BUS-SEAT-01",
        name: "Xe Ghế Ngồi 16 Chỗ",
        licensePlate: "51B-11111",
        busType: "SEAT",
        seatCount: 16
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/buses", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"] }
  }
});

busReqs.push({
  name: "6. Create Bus SLEEPER Success",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 201\", function () { pm.response.to.have.status(201); });",
        "pm.test(\"Status is success\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    pm.expect(jsonData.data.code).to.eql(\"BUS-SLEEPER-02\");",
        "    pm.expect(jsonData.data.busTypeLabel).to.eql(\"Xe giường nằm\");",
        "    if(jsonData.data.id) pm.environment.set(\"busSleeperId\", jsonData.data.id);",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BUS-SLEEPER-02",
        name: "Xe Giường Nằm 36 Chỗ",
        licensePlate: "51B-22222",
        busType: "SLEEPER",
        seatCount: 36
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/buses", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"] }
  }
});

busReqs.push({
  name: "7. Create Bus LIMOUSINE Success",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 201\", function () { pm.response.to.have.status(201); });",
        "pm.test(\"Status is success\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    pm.expect(jsonData.data.code).to.eql(\"BUS-LIMO-03\");",
        "    pm.expect(jsonData.data.busTypeLabel).to.eql(\"Xe limousine\");",
        "    if(jsonData.data.id) pm.environment.set(\"busLimousineId\", jsonData.data.id);",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BUS-LIMO-03",
        name: "Xe Limousine 22 Chỗ",
        licensePlate: "51B-33333",
        busType: "LIMOUSINE",
        seatCount: 22
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/buses", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"] }
  }
});

busReqs.push({
  name: "8. Create Bus Duplicate Code",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 400\", function () { pm.response.to.have.status(400); });",
        "pm.test(\"Duplicate code message matches\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"error\");",
        "    pm.expect(jsonData.message).to.contain(\"Mã xe khách đã tồn tại\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BUS-SEAT-01",
        name: "Xe Ghế Ngồi Trùng Mã",
        licensePlate: "51B-44444",
        busType: "SEAT",
        seatCount: 16
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/buses", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"] }
  }
});

busReqs.push({
  name: "9. Create Bus Duplicate License Plate",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 400\", function () { pm.response.to.have.status(400); });",
        "pm.test(\"Duplicate license plate message matches\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"error\");",
        "    pm.expect(jsonData.message).to.contain(\"Biển số xe đã tồn tại\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BUS-SEAT-04",
        name: "Xe Ghế Ngồi Trùng Biển Số",
        licensePlate: "51B-11111",
        busType: "SEAT",
        seatCount: 16
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/buses", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"] }
  }
});

busReqs.push({
  name: "10. Create Bus Invalid Code Format",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 400\", function () { pm.response.to.have.status(400); });",
        "pm.test(\"Validation error on code\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"error\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "bus_seat_01!", // lowercase and exclamation are invalid
        name: "Xe Ghế Ngồi Sai Mã",
        licensePlate: "51B-55555",
        busType: "SEAT",
        seatCount: 16
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/buses", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"] }
  }
});

busReqs.push({
  name: "11. Create Bus Seat Count Invalid (Min 1)",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 400\", function () { pm.response.to.have.status(400); });",
        "pm.test(\"Validation error on seatCount\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"error\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BUS-SEAT-05",
        name: "Xe Ghế Ngồi 0 Chỗ",
        licensePlate: "51B-55555",
        busType: "SEAT",
        seatCount: 0 // invalid min is 1
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/buses", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"] }
  }
});

busReqs.push({
  name: "12. List Buses",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 200\", function () { pm.response.to.have.status(200); });",
        "pm.test(\"List retrieved successfully\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    pm.expect(jsonData.data.content).to.be.an(\"array\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/buses?page=0&size=10", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"], query: [{key: "page", value: "0"}, {key: "size", value: "10"}] }
  }
});

busReqs.push({
  name: "13. Search Buses By Keyword",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 200\", function () { pm.response.to.have.status(200); });",
        "pm.test(\"Keyword filter works\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    pm.expect(jsonData.data.content.length).to.be.above(0);",
        "    var match = jsonData.data.content.every(b => b.name.includes(\"Sleeper\") || b.code.includes(\"SLEEPER\") || b.busType === \"SLEEPER\");",
        "    pm.expect(match).to.be.true;",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/buses?search=SLEEPER", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"], query: [{key: "search", value: "SLEEPER"}] }
  }
});

busReqs.push({
  name: "14. Filter Buses By Active Status",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 200\", function () { pm.response.to.have.status(200); });",
        "pm.test(\"Active filter works\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    var allActive = jsonData.data.content.every(b => b.active === true);",
        "    pm.expect(allActive).to.be.true;",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/buses?active=true", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"], query: [{key: "active", value: "true"}] }
  }
});

busReqs.push({
  name: "15. Get Bus Detail (Without Nested Seats)",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 200\", function () { pm.response.to.have.status(200); });",
        "pm.test(\"No nested seats in detail response\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    pm.expect(jsonData.data.seats).to.be.undefined;",
        "    pm.expect(jsonData.data.busTypeLabel).to.eql(\"Xe ghế ngồi\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/buses/{{busId}}", host: ["{{baseUrl}}"], path: ["api", "v1", "buses", "{{busId}}"] }
  }
});

busReqs.push({
  name: "16. Get Bus Seats sorted by coordinate",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 200\", function () { pm.response.to.have.status(200); });",
        "pm.test(\"Seats coordinate sorted\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    pm.expect(jsonData.data).to.be.an(\"array\");",
        "    pm.expect(jsonData.data.length).to.eql(16);",
        "    pm.expect(jsonData.data[0].seatNumber).to.eql(\"A01\");",
        "    pm.expect(jsonData.data[0].seatTypeLabel).to.eql(\"Ghế thường\");",
        "    if (jsonData.data.length > 0) pm.environment.set(\"busSeatId\", jsonData.data[0].id);",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/buses/{{busId}}/seats", host: ["{{baseUrl}}"], path: ["api", "v1", "buses", "{{busId}}", "seats"] }
  }
});

busReqs.push({
  name: "17. Verify Sleeper Bus Seat Generation Math",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 200\", function () { pm.response.to.have.status(200); });",
        "pm.test(\"Verify Sleeper math properties\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    var floor1 = jsonData.data.filter(s => s.floorNo === 1);",
        "    var floor2 = jsonData.data.filter(s => s.floorNo === 2);",
        "    pm.expect(floor1.length).to.eql(18);",
        "    pm.expect(floor2.length).to.eql(18);",
        "    pm.expect(floor1[0].seatNumber).to.eql(\"A01\");",
        "    pm.expect(floor2[0].seatNumber).to.eql(\"B01\");",
        "    pm.expect(floor1[0].seatTypeLabel).to.eql(\"Giường nằm\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/buses/{{busSleeperId}}/seats", host: ["{{baseUrl}}"], path: ["api", "v1", "buses", "{{busSleeperId}}", "seats"] }
  }
});

busReqs.push({
  name: "18. Verify Limousine Bus Seat Generation Math",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 200\", function () { pm.response.to.have.status(200); });",
        "pm.test(\"Verify Limousine math properties\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    var floor1 = jsonData.data.filter(s => s.floorNo === 1);",
        "    var floor2 = jsonData.data.filter(s => s.floorNo === 2);",
        "    pm.expect(floor1.length).to.eql(11);",
        "    pm.expect(floor2.length).to.eql(11);",
        "    pm.expect(floor1[0].seatNumber).to.eql(\"L1-01\");",
        "    pm.expect(floor2[0].seatNumber).to.eql(\"L2-01\");",
        "    pm.expect(floor1[0].seatTypeLabel).to.eql(\"Ghế VIP\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/buses/{{busLimousineId}}/seats", host: ["{{baseUrl}}"], path: ["api", "v1", "buses", "{{busLimousineId}}", "seats"] }
  }
});

busReqs.push({
  name: "19. Update Bus metadata (Name only, no seat layout change)",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 200\", function () { pm.response.to.have.status(200); });",
        "pm.test(\"Metadata updated correctly\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    pm.expect(jsonData.data.name).to.eql(\"Xe Ghế Ngồi 16 Chỗ (Updated)\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "PUT",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BUS-SEAT-01",
        name: "Xe Ghế Ngồi 16 Chỗ (Updated)",
        licensePlate: "51B-11111",
        busType: "SEAT",
        seatCount: 16
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/buses/{{busId}}", host: ["{{baseUrl}}"], path: ["api", "v1", "buses", "{{busId}}"] }
  }
});

busReqs.push({
  name: "20. Update Bus layout regeneration (Proposal 2)",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 200\", function () { pm.response.to.have.status(200); });",
        "pm.test(\"Layout regenerated correctly\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"success\");",
        "    pm.expect(jsonData.data.seatCount).to.eql(20);",
        "    pm.expect(jsonData.data.code).to.eql(\"BUS-SEAT-01-NEW\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "PUT",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BUS-SEAT-01-NEW",
        name: "Xe Ghế Ngồi Tái Sinh 20 Chỗ",
        licensePlate: "51B-11111",
        busType: "SEAT",
        seatCount: 20
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/buses/{{busId}}", host: ["{{baseUrl}}"], path: ["api", "v1", "buses", "{{busId}}"] }
  }
});

busReqs.push({
  name: "21. Deactivate Bus (Soft delete propagation)",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 200\", function () { pm.response.to.have.status(200); });"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "PATCH",
    header: [],
    url: {
      raw: "{{baseUrl}}/api/v1/buses/{{busId}}/status?active=false",
      host: ["{{baseUrl}}"],
      path: ["api", "v1", "buses", "{{busId}}", "status"],
      query: [{ key: "active", value: "false" }]
    }
  }
});

busReqs.push({
  name: "22. Verify Bus is Soft-Deleted",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 404\", function () { pm.response.to.have.status(404); });",
        "pm.test(\"Bus is soft-deleted successfully\", function () {",
        "    var jsonData = pm.response.json();",
        "    pm.expect(jsonData.status).to.eql(\"error\");",
        "    pm.expect(jsonData.message).to.contain(\"Xe khách không tồn tại\");",
        "});"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{adminToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/buses/{{busId}}", host: ["{{baseUrl}}"], path: ["api", "v1", "buses", "{{busId}}"] }
  }
});

busReqs.push({
  name: "23. RBAC: Staff Can List Buses but Cannot Manage",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 200\", function () { pm.response.to.have.status(200); });"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{staffToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/buses?page=0&size=10", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"], query: [{key: "page", value: "0"}, {key: "size", value: "10"}] }
  }
});

busReqs.push({
  name: "24. RBAC: Staff Cannot Create Bus",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 403\", function () { pm.response.to.have.status(403); });"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{staffToken}}", type: "string" }] },
    method: "POST",
    header: [],
    body: {
      mode: "raw",
      raw: JSON.stringify({
        code: "BUS-FORBIDDEN",
        name: "Xe Bị Chặn",
        licensePlate: "51B-99999",
        busType: "SEAT",
        seatCount: 16
      }, null, 2),
      options: { raw: { language: "json" } }
    },
    url: { raw: "{{baseUrl}}/api/v1/buses", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"] }
  }
});

busReqs.push({
  name: "25. RBAC: Driver Cannot Access Buses",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 403\", function () { pm.response.to.have.status(403); });"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{driverToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/buses?page=0&size=10", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"], query: [{key: "page", value: "0"}, {key: "size", value: "10"}] }
  }
});

busReqs.push({
  name: "26. RBAC: Customer Cannot Access Buses",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 403\", function () { pm.response.to.have.status(403); });"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    auth: { type: "bearer", bearer: [{ key: "token", value: "{{customerToken}}", type: "string" }] },
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/buses?page=0&size=10", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"], query: [{key: "page", value: "0"}, {key: "size", value: "10"}] }
  }
});

busReqs.push({
  name: "27. RBAC: No Token Access",
  event: [{
    listen: 'test',
    script: {
      exec: [
        "pm.test(\"Status code is 401\", function () { pm.response.to.have.status(401); });"
      ],
      type: "text/javascript"
    }
  }],
  request: {
    method: "GET",
    url: { raw: "{{baseUrl}}/api/v1/buses?page=0&size=10", host: ["{{baseUrl}}"], path: ["api", "v1", "buses"], query: [{key: "page", value: "0"}, {key: "size", value: "10"}] }
  }
});

busFolder.item = busReqs;

fs.writeFileSync(envPath, JSON.stringify(env, null, '\t'));
fs.writeFileSync(collPath, JSON.stringify(coll, null, '\t'));
console.log("Successfully generated both BT-STATION-001 and BT-BUS-001 Postman definitions!");
