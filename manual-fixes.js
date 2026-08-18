const fs = require('fs');
const replacements = [
  ['admin-service/src/application/api/admin-api.impl.ts', '../../application/dtos/responses/admin.dto', '../../api/dtos/responses/admin.dto'],
  ['admin-service/src/application/mappers/admin-dto.mapper.ts', '../../application/dtos/responses/admin.dto', '../../api/dtos/responses/admin.dto'],
  ['admin-service/src/application/mappers/case-dto.mapper.ts', '../../application/dtos/responses/case.dto', '../../api/dtos/responses/case.dto'],
  ['admin-service/src/application/queries/admin-query.service.ts', '../../application/dtos/responses/admin.dto', '../../api/dtos/responses/admin.dto'],
  ['admin-service/src/application/queries/case-query.service.ts', '../../application/dtos/responses/case.dto', '../../api/dtos/responses/case.dto'],
  ['shared/contracts/admin/index.ts', '../internal/api/dtos/responses/admin.dto', '@admin/api/dtos/responses/admin.dto'],
  ['shared/contracts/admin/index.ts', '../internal/api/dtos/responses/case.dto', '@admin/api/dtos/responses/case.dto'],
  ['shared/contracts/admin/index.ts', '../internal/api/dtos/requests/department.dto', '@admin/api/dtos/requests/department.dto']
];

for (const r of replacements) {
  if (fs.existsSync(r[0])) {
    let content = fs.readFileSync(r[0], 'utf-8');
    content = content.replace(r[1], r[2]);
    fs.writeFileSync(r[0], content);
  }
}
