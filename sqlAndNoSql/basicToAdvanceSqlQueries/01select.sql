-- 1. Users Table
-- Select all users from the users table.
SELECT
    *
from
    users;

-- Select only username and email of all users.
SELECT
    username,
    email
from
    users;

-- Find all users who have the role "admin".
-- scalar subquery filter
SELECT
    *
FROM
    users
Where
    users.role_id = (
        SELECT
            role_id
        from
            roles
        where
            role_name = 'Admin'
    );

-- Using INNER JOIN
SELECT
    u.*
FROM
    users u
    INNER JOIN roles r ON u.role_id = r.role_id
where
    r.role_name = 'Admin';

-- Using exists
SELECT
    u.*
FROM
    users u
WHERE
    EXISTS(
        -- SELECT 1 for readability makes it clear we are only testing for existence
        SELECT
            1
        from
            roles r
        where
            u.role_id = r.role_id
            AND role_name = 'Admin'
    );

-- Using IN
SELECT
    *
FROM
    users
Where
    role_id IN (
        SELECT
            role_id
        from
            roles
        where
            role_name = 'Admin'
    );

-- Using a CTE for readability
WITH admin_roles AS (
    SELECT
        role_id
    FROM
        roles
    WHERE
        role_name = 'Admin'
)
SELECT
    u.*
FROM
    users u
    JOIN admin_roles ar ON u.role_id = ar.role_id;

-- Select users whose created_at date is in 2025.
SELECT
    *
FROM
    users
WHERE
    EXTRACT(
        YEAR
        FROM
            created_at
    ) = '2025';

-- Using a date range
SELECT
    *
FROM
    users
WHERE
    created_at >= '2025-01-01'
    AND created_at < '2026-01-01';

-- 2. Roles Table
-- Select all roles available.
SELECT
    *
FROM
    roles;

-- Select users and their roles (using a JOIN between users and roles).
SELECT
    u.*,
    r.role_name as user_role
FROM
    users u
    INNER JOIN roles r ON u.role_id = r.role_id;

-- All roles even if no user has them
SELECT
    u.*,
    r.role_name AS user_role
FROM
    roles r
    LEFT JOIN users u ON u.role_id = r.role_id;

-- 3. Products Table
-- Select all products with their name and price.
SELECT
    name,
    price
FROM
    products;

-- Select products that cost more than 100.
SELECT
    *
FROM
    products
WHERE
    price > 100 -- Select the top 5 most expensive products.
SELECT
    *
FROM
    products
ORDER BY
    price DESC
LIMIT
    5;

-- Select the average price of products.
SELECT
    AVG(price) as avg_price
FROM
    products;

-- 4. Orders Table
-- Select all orders placed in the last 30 days.
SELECT
    *
FROM
    orders
WHERE
    order_date >= NOW() - INTERVAL '30 days';

-- Select the total number of orders per user_id.
SELECT
    COUNT(id) as order_count,
    user_id
FROM
    orders
GROUP BY
    user_id;

-- Select the user who has placed the maximum number of orders.
SELECT
    u.*,
    COUNT(o.id) as total_orders
FROM
    orders o
    LEFT JOIN users u ON u.id = o.user_id
GROUP BY
    u.id
ORDER BY
    total_orders DESC
LIMIT
    1;

-- Select orders that have a total amount greater than 500.
SELECT
    o.id,
    SUM(oi.price_at_order * oi.quantity) as total_order_amount
FROM
    orders o
    JOIN order_items oi ON o.id = oi.order_id
GROUP BY
    o.id
HAVING
    SUM(oi.price_at_order * oi.quantity) > 500;

-- using a subquery so alias works
SELECT
    *
FROM
    (
        SELECT
            o.id,
            SUM(oi.price_at_order * oi.quantity) as total_order_amount
        FROM
            orders o
            JOIN order_items oi ON o.id = oi.order_id
        GROUP BY
            o.id
    ) t
WHERE
    t.total_order_amount > 500;

-- 5. Order_Items Table
-- Select all order items along with product names (JOIN with products).
-- Select the total quantity sold per product.
-- Select the product that has been ordered the most times.
-- Select the total revenue generated per order.
-- 6. Reviews Table
-- Select all reviews with their rating and comment.
-- Select the average rating per product.
-- Select products that have more than 10 reviews.
-- Select the top 3 highest-rated products.
-- 7. Advanced (Multiple Joins)
-- Select all orders along with the user’s name and email.
-- Select all products with their average rating and total quantity sold.
-- Select the top 5 users who have spent the most money (JOIN orders, order_items, products)