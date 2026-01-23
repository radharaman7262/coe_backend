export const centerAdminListQuery = `
WITH ranked_users AS (
  SELECT 
    um.id,
    ROW_NUMBER() OVER (ORDER BY um.id ASC) AS rn
  FROM usermaster um
  INNER JOIN rolemaster rm ON rm.id = um.roleId
  WHERE rm.name = 'Center Admin'
  /**SEARCH_CONDITION**/
)
SELECT 
  um.id,
  um.firstName,
  um.lastName,
  um.phone,
  um.email,
  um.roleId,
  rm.name AS roleName,
  usm.specializationId,
  spm.name AS specializationName,
  cm.id AS centerId,
  cm.name AS centerName,
  um.status as status
FROM ranked_users ru
INNER JOIN usermaster um ON um.id = ru.id
INNER JOIN rolemaster rm ON rm.id = um.roleId
INNER JOIN userspecializationmapping usm ON usm.userId = um.id
INNER JOIN specializationmaster spm ON spm.id = usm.specializationId
LEFT JOIN centermaster cm ON cm.userId = um.id
WHERE ru.rn BETWEEN ? AND ?
ORDER BY um.id ASC
`;

export const centerAdminListCountQuery = `
SELECT COUNT(DISTINCT um.id) AS count
FROM usermaster um
INNER JOIN rolemaster rm ON rm.id = um.roleId
WHERE rm.name = 'Center Admin'
/**SEARCH_CONDITION**/
`;
