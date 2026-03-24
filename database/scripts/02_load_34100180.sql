-- Load Data Script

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
	value_pct = NULLIF(TRIM(@value_pct), ''),
	decimals = CASE
		WHEN TRIM(@decimals) REGEXP '^[0-9]+$' THEN CAST(TRIM(@decimals) AS UNSIGNED)
		ELSE NULL
	END;
