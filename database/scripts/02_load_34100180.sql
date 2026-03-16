USE template_db;

LOAD DATA INFILE '/tmp/34100180.csv'
INTO TABLE statcan_34100180_condition_raw
FIELDS TERMINATED BY ','
ENCLOSED BY '"'
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(ref_date, geo, dguid, facility_type, condition_rating, uom, uom_id,
 scalar_factor, scalar_id, vector_code, coordinate, @value_pct,
 status, symbol, terminated_flag, @decimals)
SET
  value_pct = NULLIF(@value_pct, ''),
  decimals = NULLIF(REPLACE(@decimals, CHAR(13), ''), '');
