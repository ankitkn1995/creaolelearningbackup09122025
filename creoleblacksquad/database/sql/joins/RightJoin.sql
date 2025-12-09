-- Show all employees and the order IDs they handled, including employees who have not handled any orders
SELECT od.OrderID, es.FirstName, es.LastName
FROM Orders as od
RIGHT JOIN Employees as es
ON od.EmployeeID = es.EmployeeID
ORDER BY od.OrderID

-- Retrieve all orders along with their shipper details, showing all shippers even if they have no orders.
SELECT od.OrderID, sp.*
FROM Orders as od
RIGHT JOIN Shippers as sp
ON od.ShipperID = sp.ShipperID
ORDER BY sp.ShipperID

-- Show all products along with their category names, including categories that currently have no products
SELECT p.ProductID, p.ProductName, c.CategoryID,c.CategoryName
FROM Products as p
RIGHT JOIN Categories as c 
ON p.CategoryID = c.CategoryID
ORDER BY c.CategoryID

-- List all employees who have handled orders, and include employees who have not handled any orders
SELECT e.EmployeeID,e.FIRSTNAME, e.LASTNAME, o.OrderID
FROM Orders as o
RIGHT JOIN Employees as e
ON o.EmployeeID = e.EmployeeID
ORDER BY o.OrderID
