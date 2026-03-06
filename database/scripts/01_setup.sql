use template_db;

create table if not exists note
(
    id int auto_increment comment 'Primary Key'
        primary key,
    text varchar(255) null,
    status varchar(20) not null default 'NOT_STARTED',
    due_date datetime null
);

-- StatCan raw import table
CREATE TABLE IF NOT EXISTS statcan_34100180_condition_raw
(
  ref_date INT NOT NULL,
  geo VARCHAR(128) NOT NULL,
  dguid VARCHAR(32) NULL,
  facility_type VARCHAR(255) NOT NULL,
  condition_rating VARCHAR(64) NOT NULL,
  uom VARCHAR(64) NOT NULL,
  uom_id INT NULL,
  scalar_factor VARCHAR(64) NULL,
  scalar_id INT NULL,
  vector_code VARCHAR(32) NULL,
  coordinate VARCHAR(64) NULL,
  value_pct DECIMAL(10,4) NULL,
  status VARCHAR(32) NULL,
  symbol VARCHAR(32) NULL,
  terminated_flag VARCHAR(32) NULL,
  decimals INT NULL,
  INDEX idx_geo_year (geo, ref_date),
  INDEX idx_condition (condition_rating),
  INDEX idx_facility (facility_type)
);

-- Scatterplot helper for unweighted % of facilites in Poor/Very poor condition by region and year
CREATE OR REPLACE VIEW v_condition_poor_by_region AS
SELECT
  geo,
  ref_date,
  AVG(value_pct) AS pct_poor_unweighted
FROM statcan_34100180_condition_raw
WHERE condition_rating IN ('Poor', 'Very poor')
GROUP BY geo, ref_date;
