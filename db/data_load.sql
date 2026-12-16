SET search_path TO project;


TRUNCATE Users, Genres, CinemaHalls, SeatTypes, ProjectionTypes, Products RESTART IDENTITY CASCADE;

INSERT INTO Users (user_id, name, surname, username, password) VALUES
(1, 'Medina', 'Dzafce', 'medina_dzafce', '$2y$10$GHx/dEQSx3WUshDdbSFYpOeirTjar9cIQafKgDmkds/Ljz8RVYGrW'),
(2, 'Ivona', 'Mitic', 'ivona_mitic', '$2y$10$e96W7TvekUk7fekf0H.UjOVMHJiZwQZj2UCXyqex5eN/qNoIuF6ku'),
(3, 'Filip', 'Trajkov', 'filip_trajkov', '$2y$10$3CeZ.cXlqwbK896cb36WQeahbsMob6jz1UUfna0HGu/OmunuZrUbi'),
(4, 'Filip', 'Atanasovski', 'filip_atanasovski', '$2y$10$YUGxFkk8emuDapbW34POOeNMdW80I7mi4Q3.d.H5dFcbssdIS8/ei'),
(5, 'Sara', 'Dimitrova', 'sara_dimitrova123', '$2y$10$LyrTXDn6y.VqGEZuKz0LFuEDpbzgqk6AWO3wpD0T4krTBb3RD1lsG'),
(6, 'David', 'Jovanovski', 'david_jovanovski', '$2y$10$ikUSlHPYTUGIRMcuhUs0D.pgo/PM8eZwY2JyHp7SwtG/YSlMImwoi'),
(7, 'Mila', 'Angelova', 'mila_angelova', '$2y$10$ZyeV9DPj.junxIRDfxpqg.T3J3J1G.W3zvc/brbGEWWEt5G2VoqJm'),
(8, 'Leon', 'Ivanovski', 'leonivanovski', '$2y$10$90GXZtloSUOxehQQ0sWd3eWEzWZXP4sjTWn21VFC98g738eBdfnva'),
(9, 'Eva', 'Nikolova', 'eva_nikolova', '$2y$10$HgWHZihPCUfN35/idZSHHe6J2qsbWNdrAxKh66YoXhEMv231qCgMS'),
(10, 'Luka', 'Kostovski', 'luka_kostovski', '$2y$10$hwgjUknO9esY73U5hWjiruuymup12yJBAyQr8.JvjhSwZ0/Cbl5/a');

INSERT INTO Visitors (user_id, email, phone_number) VALUES
(5, 'saradimitrova@gmail.com', '072000123'),
(6, 'jovanovski@yahoo.com', '070000246'),
(7, 'milaangelova@yahoo.com', '076000607'),
(8, 'leon_ivanovski03@gmail.com', '072044001'),
(9, 'eva_nikolova@gmail.com', '070000009'),
(10, 'luka_kost@yahoo.com', '076110139');

INSERT INTO Employees (user_id, role, admin_id) VALUES
(1, 'ADMIN', NULL),
(2, 'ADMIN', NULL),
(3, 'CASHIER', NULL),
(4, 'CASHIER', NULL);

INSERT INTO Admins (user_id) VALUES
(1),
(2);

UPDATE Employees SET admin_id = 1 WHERE user_id = 2;
UPDATE Employees SET admin_id = 1 WHERE user_id = 3;
UPDATE Employees SET admin_id = 2 WHERE user_id = 4;

INSERT INTO Movies (movie_id, title, age_rating, description, duration, user_id) VALUES
(1, 'Interstellar', 'PG-13', 'A group of astronauts travels through a wormhole in search of a new home for humanity.', 169, 1),
(2, 'Prisoners', 'R', 'A desperate father searches for his missing daughter while a detective investigates the case.', 153, 1),
(3, 'Finding Nemo', 'G', 'A clownfish travels across the ocean to find his missing son.', 100, 2),
(4, 'The Truman Show', 'PG', 'A man discovers that his entire life is part of a television show.', 103, 2),
(5, 'John Wick', 'R', 'A retired assassin returns to the criminal underworld seeking revenge.', 101, 1),
(6, 'Before the Rain', 'R', 'Three interlinked stories of love and conflict set in Macedonia and London.', 113, 1),
(7, 'Honeyland', 'PG', 'Documentary about the last wild beekeeper in a remote Macedonian village.', 89, 2),
(8, 'Sister Brother Manhole Cover', 'R', 'Siblings Malina and Viktor steal bronze busts of national heroes and sell them as scrap.', 116, 1);

INSERT INTO Genres (genre_id, name) VALUES
(1, 'Action'),
(2, 'Science Fiction'),
(3, 'Thriller'),
(4, 'Animation'),
(5, 'Adventure'),
(6, 'Drama'),
(7, 'Comedy'),
(8, 'Documentary');

INSERT INTO has_genre (movie_id, genre_id) VALUES
(1, 2), (1, 5), (1, 6),
(2, 3), (2, 6),
(3, 4), (3, 5), (3, 7),
(4, 6), (4, 7),
(5, 1), (5, 3),
(6, 6),
(7, 8),
(8, 6), (8, 7);

INSERT INTO CinemaHalls (hall_id, capacity) VALUES
(1, 6),
(2, 6);

INSERT INTO SeatTypes (type_seat_id, name, extra_charge) VALUES
(1, 'Standard', 0),
(2, 'VIP', 100),
(3, 'Double', 150);

INSERT INTO Seats (hall_id, "row", number, type_seat_id) VALUES
(1, 1, 1, 1), (1, 1, 2, 1), (1, 1, 3, 1),
(1, 2, 1, 2), (1, 2, 2, 2), (1, 2, 3, 3),
(2, 1, 1, 1), (2, 1, 2, 1), (2, 1, 3, 1),
(2, 2, 1, 2), (2, 2, 2, 2), (2, 2, 3, 3);

INSERT INTO ProjectionTypes (type_projection_id, name, extra_charge) VALUES
(1, '2D', 0),
(2, '3D', 80),
(3, 'IMAX', 120);

INSERT INTO Projections (projection_id, date, start_time, base_price, movie_id, hall_id, type_projection_id, user_id) VALUES
(1, '2026-12-01', '18:00:00', 250, 1, 1, 1, 1),
(2, '2026-12-02', '20:00:00', 300, 2, 2, 2, 1),
(3, '2026-12-10', '16:00:00', 280, 3, 1, 1, 2),
(4, '2026-12-04', '21:00:00', 350, 5, 2, 3, 2),
(5, '2026-12-12', '19:00:00', 260, 4, 1, 1, 2);

INSERT INTO Products (product_id, name, price, stock, category) VALUES
(1, 'Popcorn', 150, 120, 'Food'),
(2, 'Coca-Cola', 100, 100, 'Drink'),
(3, 'Nachos', 180, 75, 'Food'),
(4, 'Water', 70, 150, 'Drink'),
(5, 'Chocolate', 90, 60, 'Snack'),
(6, 'Popcorn Combo', 260, 50, 'Combo');

INSERT INTO Payments (payment_id, amount, date, method, status, refund_amount, refund_date, user_id, order_id) VALUES
(1, 500, '2026-12-01 17:15:00', 'card', 'completed', NULL, NULL, NULL, NULL),
(2, 480, '2026-12-02 19:10:00', 'cash', 'completed', NULL, NULL, 3, NULL),
(3, 470, '2026-12-03 12:00:00', 'card', 'refunded', 470, '2026-12-04 10:00:00', NULL, NULL),
(4, 380, '2026-12-02 18:45:00', 'card', 'completed', NULL, NULL, 4, NULL),
(5, 610, '2026-12-01 16:30:00', 'card', 'completed', NULL, NULL, NULL, NULL);

INSERT INTO Tickets (ticket_id, price, status, reserv_date, pay_date, cancel_date, visitor_id, employee_id, projection_id, hall_id, "row", number, payment_id) VALUES
(1, 250, 'paid', '2026-12-01 17:00:00', '2026-12-01 17:15:00', NULL, 5, NULL, 1, 1, 1, 1, 1),
(2, 250, 'paid', '2026-12-01 17:00:00', '2026-12-01 17:15:00', NULL, 5, NULL, 1, 1, 1, 2, 1),
(3, 480, 'paid', NULL, '2026-12-02 19:10:00', NULL, 6, 3, 2, 2, 2, 1, 2),
(4, 280, 'reserved', '2026-12-05 11:00:00', NULL, NULL, 7, NULL, 3, 1, 1, 1, NULL),
(5, 470, 'cancelled', '2026-12-03 11:45:00', '2026-12-03 12:00:00', '2026-12-04 10:00:00', 8, NULL, 4, 2, 1, 2, 3),
(6, 380, 'paid', NULL, '2026-12-02 18:45:00', NULL, 9, 4, 2, 2, 1, 3, 4),
(7, 350, 'paid', '2026-12-01 16:20:00', '2026-12-01 16:30:00', NULL, 10, NULL, 1, 1, 2, 1, 5),
(8, 380, 'reserved', '2026-12-05 12:00:00', NULL, NULL, 5, NULL, 3, 1, 2, 2, NULL);

INSERT INTO Orders (order_id, date, status, user_id, ticket_id) VALUES
(1, '2026-12-01 17:20:00', 'picked_up', 5, 1),
(2, '2026-12-02 19:15:00', 'picked_up', 6, 3),
(3, '2026-12-05 11:05:00', 'pending', 7, 4),
(4, '2026-12-02 19:00:00', 'picked_up', 9, 6),
(5, '2026-12-01 16:25:00', 'picked_up', 10, 7),
(6, '2026-12-04 18:00:00', 'picked_up', 8, NULL);

INSERT INTO includes (order_id, product_id, quantity, unit_price) VALUES
(1, 1, 2, 150),
(1, 2, 1, 100),
(2, 3, 1, 180),
(2, 4, 1, 70),
(3, 1, 1, 150),
(4, 2, 2, 100),
(4, 1, 1, 150),
(5, 6, 1, 260),
(6, 4, 1, 70);

INSERT INTO Payments (payment_id, amount, date, method, status, refund_amount, refund_date, user_id, order_id) VALUES
(6, 400, '2026-12-01 17:22:00', 'card', 'completed', NULL, NULL, 3, 1),
(7, 250, '2026-12-02 19:17:00', 'cash', 'completed', NULL, NULL, 3, 2),
(8, 350, '2026-12-02 19:02:00', 'card', 'completed', NULL, NULL, 4, 4),
(9, 70, '2026-12-04 18:01:00', 'cash', 'completed', NULL, NULL, 4, 6);

UPDATE Payments SET order_id = 5 WHERE payment_id = 5;

INSERT INTO review (visitor_id, movie_id, grade, comment) VALUES
(5, 1, 5, 'Excellent movie and great visual effects.'),
(6, 2, 4, 'Interesting story and unexpected ending.'),
(9, 2, 5, 'Very suspenseful.'),
(10, 1, 4, 'Great science fiction adventure.');
