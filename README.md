# mysql database table designs

## to create tables please copy and paste following queries in mysql workbench

### user entity
create table user (
id int auto_increment primary key,
 name varchar(255),
 email varchar(255), 
 password varchar(255),
 created_at timestamp default now(),
 updated_at timestamp default now() on update now()
 );

### category entity
create table category(
id int auto_increment primary key,
name varchar(255),
created_at timestamp default now(), updated_at timestamp default now() on update now());

### service entity
create table service(
id int auto_increment primary key,
category_id int,
name varchar(255),
type enum('normal', 'vip'),
created_at timestamp default now(), updated_at timestamp default now() on update now(),
constraint fk_category_id foreign key(category_id) references category.id on delete CASCADE
);

### service_price_option table
create table service_price_option(
id int auto_increment primary key,
service_id int,
duration int,
price int,
type enum('hourly', 'weekly', 'monthly'),
created_at timestamp default now(), updated_at timestamp default now() on update now(),
constraint fk_service_id foreign key(service_id) references service(id) on delete CASCADE
);

## to create the admin make one get request in this route
http://localhost:3000/admin

# routes

### API to add categories as per the Category Schema.
    POST /category (fields [name])


### API to get a list of all categories.
     GET /categories

### API to update a single category as per the schema.
    PUT /category/:categoryId

### API to remove empty(With no services) category only.
     DELETE /category/:categoryId

### API to add services as per the Service Schema.
    POST /category/:categoryId/service (fields [name, type ]);

### API to get a list of all services inside any category.
    GET /category/:categoryId/services (along with the price options);

### Create an API to remove service from category.
    DELETE /category/:categoryId/service/:serviceId

### Create an API to update service as per the service schema.
    PUT /category/:categoryId/service/:serviceId

    (fields name, type, price, duration, options_type, remove_option_id )

   ####   for price_options first i am checking in database if any price option related to 
   #### service is present. if it is there i am updating it else i am creating a new one 
   #### with this data price, duration, options_type.

   #### remove_option_id if it is provided i am removing the attacted price options