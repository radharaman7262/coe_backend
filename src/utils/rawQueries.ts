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

// export const getAvailableSlotsQuery = ` WITH RECURSIVE dates AS (
//           SELECT DATE(?) AS date
//           UNION ALL
//           SELECT DATE_ADD(date, INTERVAL 1 DAY)
//           FROM dates
//           WHERE date < DATE(?)
//         )

//         SELECT
//              DATE_FORMAT(d.date, '%Y-%m-%d') AS date,
//             s.id AS slotId,
//             s.startTime,
//             s.endTime,
//             CASE
//                 WHEN sb_same.id IS NOT NULL THEN true
//                 ELSE false
//             END AS selected

//         FROM dates d
//         CROSS JOIN slottimemaster s

//         LEFT JOIN slotbookingmaster sb_same
//             ON sb_same.slotId = s.id
//             AND sb_same.studentId = ?
//             AND sb_same.userId = ?
//             AND DATE(sb_same.bookingDate) = d.date

//         LEFT JOIN slotbookingmaster sb_other
//             ON sb_other.slotId = s.id
//             AND DATE(sb_other.bookingDate) = d.date
//             AND NOT (
//                 sb_other.studentId = ?
//                 AND sb_other.userId = ?
//             )

//         WHERE
//             (
//                 sb_other.id IS NULL
//                 OR sb_same.id IS NOT NULL
//             )
//         AND s.roleId =?
//         ORDER BY d.date, s.startTime`;

export const getAvailableSlotsQuery = `
SELECT 
    DATE_ADD(?, INTERVAL n.n DAY) AS date,
    stm.id AS slotId,
    stm.startTime,
    stm.endTime,

    CASE 
        WHEN sbm.userId = ? AND sbm.studentId = ? THEN TRUE
        ELSE FALSE
    END AS selected

FROM 
(
    SELECT a.N + b.N * 10 AS n
    FROM 
        (SELECT 0 N UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 
         UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) a,
        (SELECT 0 N UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 
         UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) b
) n

CROSS JOIN slottimemaster stm

LEFT JOIN slotbookingmaster sbm
    ON sbm.slotId = stm.id
    AND DATE(sbm.bookingDate) = DATE_ADD(?, INTERVAL n.n DAY)
    AND sbm.userId = ?
    AND sbm.studentId = ?

WHERE 
    DATE_ADD(?, INTERVAL n.n DAY) <= ?
    AND stm.roleId = ?

    AND (
        (
            NOT EXISTS (
                SELECT 1 
                FROM slotbookingmaster sbm1
                WHERE sbm1.slotId = stm.id
                  AND DATE(sbm1.bookingDate) = DATE_ADD(?, INTERVAL n.n DAY)
                  AND sbm1.userId = ?
            )
            AND NOT EXISTS (
                SELECT 1 
                FROM slotbookingmaster sbm2
                WHERE sbm2.slotId = stm.id
                  AND DATE(sbm2.bookingDate) = DATE_ADD(?, INTERVAL n.n DAY)
                  AND sbm2.studentId = ?
            )
        )
        OR (sbm.userId = ? AND sbm.studentId = ?)
    )
AND (
    DATE_ADD(?, INTERVAL n.n DAY) >  DATE(CONVERT_TZ(NOW(), '+00:00', '+05:30'))
    OR (
        DATE_ADD(?, INTERVAL n.n DAY) =   DATE(CONVERT_TZ(NOW(), '+00:00', '+05:30'))
        AND stm.startTime >  TIME(CONVERT_TZ(NOW(), '+00:00', '+05:30'))
    )
)
ORDER BY date, stm.startTime;
`;
