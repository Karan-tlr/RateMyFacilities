use template_db;

create table if not exists note
(
    id int auto_increment comment 'Primary Key'
        primary key,
    text varchar(255) null,
    status varchar(20) not null default 'NOT_STARTED',
    due_date datetime null
);
