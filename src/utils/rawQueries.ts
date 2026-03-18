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
LEFT JOIN userspecializationmapping usm ON usm.userId = um.id
LEFT JOIN specializationmaster spm ON spm.id = usm.specializationId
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

export const getAvailableSlotsQuery = ` WITH RECURSIVE dates AS (
          SELECT DATE(?) AS date
          UNION ALL
          SELECT DATE_ADD(date, INTERVAL 1 DAY)
          FROM dates
          WHERE date < DATE(?)
        )

        SELECT 
             DATE_FORMAT(d.date, '%Y-%m-%d') AS date,
            s.id AS slotId,
            s.startTime,
            s.endTime,
            CASE 
                WHEN sb_same.id IS NOT NULL THEN true 
                ELSE false 
            END AS selected

        FROM dates d
        CROSS JOIN slottimemaster s

        LEFT JOIN slotbookingmaster sb_same
            ON sb_same.slotId = s.id
            AND sb_same.studentId = ?
            AND sb_same.userId = ?
            AND DATE(sb_same.bookingDate) = d.date

        LEFT JOIN slotbookingmaster sb_other
            ON sb_other.slotId = s.id
            AND DATE(sb_other.bookingDate) = d.date
            AND NOT (
                sb_other.studentId = ? 
                AND sb_other.userId = ?
            )

        WHERE 
            (
                sb_other.id IS NULL
                OR sb_same.id IS NOT NULL
            )
        AND s.roleId =?
        ORDER BY d.date, s.startTime`;
