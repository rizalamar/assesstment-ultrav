SELECT
  tbl1.id,
  tbl1.name,
  tbl2.name AS parent_name
FROM 
  table_child tbl1
LEFT JOIN
  table_parent tbl2 ON tbl1.parent_id = tbl2.id;