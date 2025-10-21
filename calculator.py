#!/usr/bin/env python3
"""
Простий калькулятор для терміналу
Виконує базові арифметичні операції: +, -, *, /
"""

def calculator():
    """Головна функція калькулятора"""
    print("=" * 40)
    print("Простий калькулятор")
    print("=" * 40)

    try:
        # Отримання першого числа
        num1 = float(input("Введіть перше число: "))

        # Отримання операції
        operation = input("Введіть операцію (+, -, *, /): ")

        # Перевірка валідності операції
        if operation not in ['+', '-', '*', '/']:
            print("Помилка: Невідома операція! Використовуйте +, -, * або /")
            return

        # Отримання другого числа
        num2 = float(input("Введіть друге число: "))

        # Виконання операції
        if operation == '+':
            result = num1 + num2
            print(f"\nРезультат: {num1} + {num2} = {result}")
        elif operation == '-':
            result = num1 - num2
            print(f"\nРезультат: {num1} - {num2} = {result}")
        elif operation == '*':
            result = num1 * num2
            print(f"\nРезультат: {num1} * {num2} = {result}")
        elif operation == '/':
            if num2 == 0:
                print("\nПомилка: Ділення на нуль неможливе!")
            else:
                result = num1 / num2
                print(f"\nРезультат: {num1} / {num2} = {result}")

    except ValueError:
        print("\nПомилка: Введіть коректне число!")
    except KeyboardInterrupt:
        print("\n\nРоботу калькулятора завершено.")
    except Exception as e:
        print(f"\nВиникла помилка: {e}")

if __name__ == "__main__":
    calculator()
