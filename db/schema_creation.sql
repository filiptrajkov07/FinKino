DROP SCHEMA IF EXISTS project CASCADE;
CREATE SCHEMA project;
SET search_path TO project;

CREATE TABLE Users(
user_id BIGINT PRIMARY KEY,
name TEXT NOT NULL,
surname TEXT NOT NULL,
username TEXT NOT NULL UNIQUE,
password TEXT NOT NULL
);

CREATE TABLE Visitors(
user_id BIGINT PRIMARY KEY,
email TEXT NOT NULL UNIQUE,
phone_number TEXT,
FOREIGN KEY (user_id) REFERENCES Users(user_id)
ON DELETE CASCADE
);

CREATE TABLE Employees(
user_id BIGINT PRIMARY KEY,
role TEXT NOT NULL,
admin_id BIGINT,
FOREIGN KEY (user_id) REFERENCES Users(user_id)
ON DELETE CASCADE
);

CREATE TABLE Admins(
user_id BIGINT PRIMARY KEY REFERENCES Employees(user_id)
ON DELETE CASCADE
);

CREATE TABLE Movies(
movie_id BIGINT PRIMARY KEY,
title TEXT NOT NULL,
age_rating TEXT NOT NULL,
description TEXT,
duration INT NOT NULL CHECK (duration > 0),
user_id BIGINT NOT NULL,
FOREIGN KEY (user_id) REFERENCES Admins(user_id)
ON DELETE RESTRICT
);

CREATE TABLE Genres(
genre_id BIGINT PRIMARY KEY,
name TEXT NOT NULL UNIQUE
);

CREATE TABLE CinemaHalls(
hall_id BIGINT PRIMARY KEY,
capacity INT NOT NULL CHECK (capacity > 0)
);

CREATE TABLE SeatTypes(
type_seat_id BIGINT PRIMARY KEY,
name TEXT NOT NULL UNIQUE,
extra_charge INT NOT NULL DEFAULT 0 CHECK (extra_charge >= 0)
);

CREATE TABLE Seats(
hall_id BIGINT NOT NULL,
"row" INT NOT NULL CHECK ("row" > 0),
number INT NOT NULL CHECK (number > 0),
type_seat_id BIGINT NOT NULL,
PRIMARY KEY (hall_id, "row", number),
FOREIGN KEY (hall_id) REFERENCES CinemaHalls(hall_id),
FOREIGN KEY (type_seat_id) REFERENCES SeatTypes(type_seat_id)
);

CREATE TABLE ProjectionTypes(
type_projection_id BIGINT PRIMARY KEY,
name TEXT NOT NULL UNIQUE,
extra_charge INT NOT NULL DEFAULT 0 CHECK (extra_charge >= 0)
);

CREATE TABLE Projections(
projection_id BIGINT PRIMARY KEY,
date DATE NOT NULL,
start_time TIME NOT NULL,
base_price INT NOT NULL CHECK (base_price >= 0),
movie_id BIGINT NOT NULL,
hall_id BIGINT NOT NULL,
type_projection_id BIGINT NOT NULL,
user_id BIGINT NOT NULL,
FOREIGN KEY (movie_id) REFERENCES Movies(movie_id),
FOREIGN KEY (hall_id) REFERENCES CinemaHalls(hall_id),
FOREIGN KEY (type_projection_id) REFERENCES ProjectionTypes(type_projection_id),
FOREIGN KEY (user_id) REFERENCES Admins(user_id),
UNIQUE (hall_id, date, start_time)
);

CREATE TABLE Products(
product_id BIGINT PRIMARY KEY,
name TEXT NOT NULL,
price INT NOT NULL CHECK (price >= 0),
stock INT NOT NULL CHECK (stock >= 0),
category TEXT NOT NULL
);

CREATE TABLE Tickets(
ticket_id BIGINT PRIMARY KEY,
price INT NOT NULL CHECK (price >= 0),
status TEXT NOT NULL CHECK (status IN ('reserved', 'paid', 'cancelled')),
reserv_date TIMESTAMP,
pay_date TIMESTAMP,
cancel_date TIMESTAMP,
visitor_id BIGINT,
employee_id BIGINT,
projection_id BIGINT NOT NULL,
hall_id BIGINT NOT NULL,
"row" INT NOT NULL,
number INT NOT NULL,
payment_id BIGINT,
FOREIGN KEY (visitor_id) REFERENCES Visitors(user_id),
FOREIGN KEY (employee_id) REFERENCES Employees(user_id),
FOREIGN KEY (projection_id) REFERENCES Projections(projection_id),
FOREIGN KEY (hall_id, "row", number) REFERENCES Seats(hall_id, "row", number),
CHECK (visitor_id IS NOT NULL OR employee_id IS NOT NULL)
);

CREATE UNIQUE INDEX ticket_seat
ON Tickets (projection_id, hall_id, "row", number)
WHERE status <> 'cancelled';

CREATE TABLE Orders(
order_id BIGINT PRIMARY KEY,
date TIMESTAMP NOT NULL DEFAULT now(),
status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'ready', 'picked_up', 'cancelled')),
user_id BIGINT NOT NULL,
ticket_id BIGINT,
FOREIGN KEY (user_id) REFERENCES Visitors(user_id),
FOREIGN KEY (ticket_id) REFERENCES Tickets(ticket_id)
);

CREATE TABLE Payments(
payment_id BIGINT PRIMARY KEY,
amount INT NOT NULL CHECK (amount > 0),
date TIMESTAMP NOT NULL DEFAULT now(),
method TEXT NOT NULL CHECK (method IN ('card', 'cash')),
status TEXT NOT NULL CHECK (status IN ('completed', 'refunded', 'failed')),
refund_amount INT CHECK (refund_amount >= 0 AND refund_amount <= amount),
refund_date TIMESTAMP,
user_id BIGINT,
order_id BIGINT UNIQUE,
FOREIGN KEY (user_id) REFERENCES Employees(user_id),
FOREIGN KEY (order_id) REFERENCES Orders(order_id)
);

CREATE TABLE has_genre(
movie_id BIGINT,
genre_id BIGINT,
PRIMARY KEY (movie_id, genre_id),
FOREIGN KEY (movie_id) REFERENCES Movies(movie_id)
ON DELETE CASCADE,
FOREIGN KEY (genre_id) REFERENCES Genres(genre_id)
ON DELETE CASCADE
);

CREATE TABLE review(
visitor_id BIGINT,
movie_id BIGINT,
grade INT NOT NULL CHECK (grade BETWEEN 1 AND 5),
comment TEXT,
PRIMARY KEY (visitor_id, movie_id),
FOREIGN KEY (visitor_id) REFERENCES Visitors(user_id)
ON DELETE CASCADE,
FOREIGN KEY (movie_id) REFERENCES Movies(movie_id)
ON DELETE CASCADE
);

CREATE TABLE includes(
order_id BIGINT,
product_id BIGINT,
quantity INT NOT NULL CHECK (quantity > 0),
unit_price INT NOT NULL CHECK (unit_price >= 0),
PRIMARY KEY (order_id, product_id),
FOREIGN KEY (order_id) REFERENCES Orders(order_id)
ON DELETE CASCADE,
FOREIGN KEY (product_id) REFERENCES Products(product_id)
ON DELETE CASCADE
);

ALTER TABLE Employees
ADD CONSTRAINT fk_employees_admin
FOREIGN KEY (admin_id) REFERENCES Admins(user_id);

ALTER TABLE Tickets
ADD CONSTRAINT fk_tickets_payment
FOREIGN KEY (payment_id) REFERENCES Payments(payment_id);