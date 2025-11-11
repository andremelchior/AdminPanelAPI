create database dados;
use dados;

create table usuarios(
id int auto_increment not null,
nome varchar(20) null,
email varchar(30) null,
senha varchar(10) null,
primary key(id));

insert into usuarios values
(1, "admin", "admin@gmail.com", "admin1234"),
(2, "Bruno", "bruno@gmail.com", "123"),
(3, "Vivian", "vivian@gmail.com", "321"),
(4, "Marco", "marco@gmail.com", "876");