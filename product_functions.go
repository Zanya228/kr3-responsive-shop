package main

import (
	"errors"
	"fmt"
	"math"
	"os"
	"strconv"
	"strings"
)

type Product struct {
	ShortTitle string
	Price      float64
	IsActive   bool
	Stock      int
}

var products = map[string]Product{
	"ps5": {
		ShortTitle: "Консоль Sony PlayStation 5",
		Price:      84999,
		IsActive:   true,
		Stock:      5,
	},
}

func formatPrice(price float64) string {
	formatted := strconv.FormatFloat(math.Round(price*100)/100, 'f', 2, 64)
	parts := strings.SplitN(formatted, ".", 2)
	if len(parts) != 2 {
		return formatted + "\u00a0₽"
	}

	integer := parts[0]
	sign := ""
	if strings.HasPrefix(integer, "-") {
		sign = "-"
		integer = strings.TrimPrefix(integer, "-")
	}

	groups := make([]string, 0, (len(integer)+2)/3)
	first := len(integer) % 3
	if first > 0 {
		groups = append(groups, integer[:first])
	}
	for i := first; i < len(integer); i += 3 {
		groups = append(groups, integer[i:i+3])
	}
	return sign + strings.Join(groups, "\u00a0") + "," + parts[1] + "\u00a0₽"
}

func calculateDiscount(price, percent float64) (float64, error) {
	if math.IsNaN(price) || math.IsInf(price, 0) || price < 0 ||
		math.IsNaN(percent) || math.IsInf(percent, 0) || percent < 0 || percent > 100 {
		return 0, errors.New("цена должна быть неотрицательной, скидка — от 0 до 100%")
	}
	return math.Round(price*(percent/100)*100) / 100, nil
}

func getProductStatus(item Product) string {
	canOrder := item.IsActive && item.Stock > 0
	if canOrder {
		return "В наличии"
	}
	if !item.IsActive {
		return "Снят с продажи"
	}
	return "Нет в наличии"
}

func getShortDescription(item Product) string {
	return fmt.Sprintf("%s — %s. %s.", item.ShortTitle, formatPrice(item.Price), getProductStatus(item))
}

func main() {
	discount, err := calculateDiscount(1000, 10)
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}

	fmt.Println(formatPrice(1234.5))
	fmt.Println(discount)
	fmt.Println(getProductStatus(Product{IsActive: true, Stock: 5}))
	fmt.Println(getProductStatus(Product{IsActive: true, Stock: 0}))
	fmt.Println(getProductStatus(Product{IsActive: false, Stock: 5}))
	fmt.Println(getShortDescription(products["ps5"]))
}
