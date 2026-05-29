n=int(input("Введіть кількість кутів у фігури: "))

import turtle

turtle.reset()

for i in range(n):
    
    turtle.forward(100)
    turtle.right(360/n)

turtle.up()
turtle.goto(250, 0)
turtle.down()

for i in range(n):
    
    turtle.forward(100)
    turtle.right(360/n)
    
turtle.done()