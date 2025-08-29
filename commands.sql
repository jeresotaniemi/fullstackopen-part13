/*  Tehtävät 13.1 & 13.2:   */
CREATE TABLE blogs (
    id SERIAL PRIMARY KEY,
    author text,
    url text NOT NULL,
    title text NOT NULL,
    likes integer DEFAULT 0
);

insert into blogs (author, url, title, likes) values ('Kirjailija 1', 'http://example.com', 'Esimerkki Blogi', 15);
insert into blogs (url, title) values ('http://example.com', 'Kiva Blogi');

/*  Tehtävä 13.3:   */
SELECT COALESCE(author, 'Unknown author') || ': ' || title || ', ' || likes AS blogs 
FROM blogs;