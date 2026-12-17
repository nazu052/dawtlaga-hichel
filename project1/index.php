
<?php
require_once 'config.php';

$products = [
    [
        "name" => "Цүнх",
        "price" => 85000,
        "quantity" => 2
    ],
    [
        "name" => "Гутал",
        "price" => 150000,
        "quantity" => 1
    ],
    [
        "name" => "Цамц",
        "price" => 65000,
        "quantity" => 3
    ],
    [
        "name" => "Өмд",
        "price" => 120000,
        "quantity" => 2
    ],
    [
        "name" => "Малгай",
        "price" => 35000,
        "quantity" => 4
    ]
];

// Бүтээгдэхүүний нэрийн эхний үсгийг том болгох
function capitalizeName($name) {
    return $name;
}

// Нийт үнийг бодох
$total = array_sum(array_map(
    fn($p) => $p['price'] * $p['quantity'],
    $products
));

// 100000₮-аас дээш үнэтэй бүтээгдэхүүнийг ялгах
$sortedProducts = $products;

// Үнээр өсөх дарааллаар эрэмбэлэх
usort($sortedProducts, function($a, $b) {
    return $a['price'] <=> $b['price'];
});

// 10% хямдрал тооцох
$discountedProducts = array_map(function($p) {
    $p['discountPrice'] = $p['price'] * 0.9;
    return $p;
}, $sortedProducts);

// Фибоначчийн эхний 10 тоо
$fibonacci = [0, 1];

for ($i = 2; $i < 10; $i++) {
    $fibonacci[] = $fibonacci[$i - 1] + $fibonacci[$i - 2];
}

include 'header.php';
?>

<h2>Манай дэлгүүрийн бүтээгдэхүүн</h2>

<h3>1. Бүтээгдэхүүний жагсаалт</h3>

<table border="1" cellpadding="10">
    <tr>
        <th>№</th>
        <th>Нэр</th>
        <th>Үнэ</th>
        <th>Тоо ширхэг</th>
    </tr>

    <?php foreach ($products as $index => $p): ?>
    <tr style="<?= $p['price'] > 100000 ? 'background-color: #ffcccc;' : '' ?>">
        <td><?= $index + 1 ?></td>
        <td><?= htmlspecialchars(capitalizeName($p['name'])) ?></td>
        <td><?= number_format($p['price']) ?>₮</td>
        <td><?= $p['quantity'] ?></td>
    </tr>
    <?php endforeach; ?>
</table>

<h3>2. Нийт дүн</h3>
<p>
    Нийт үнэ:
    <strong><?= number_format($total) ?>₮</strong>
</p>

<p style="color:red;">
    Улаан өнгөөр 100000₮-аас дээш үнэтэй бүтээгдэхүүнийг тэмдэглэв.
</p>

<h3>3. Үнээр эрэмбэлсэн, 10% хямдралтай бүтээгдэхүүн</h3>

<table border="1" cellpadding="10">
    <tr>
        <th>№</th>
        <th>Нэр</th>
        <th>Анхны үнэ</th>
        <th>Хямдарсан үнэ</th>
    </tr>

    <?php foreach ($discountedProducts as $index => $p): ?>
    <tr>
        <td><?= $index + 1 ?></td>
        <td><?= htmlspecialchars(capitalizeName($p['name'])) ?></td>
        <td><?= number_format($p['price']) ?>₮</td>
        <td><?= number_format($p['discountPrice']) ?>₮</td>
    </tr>
    <?php endforeach; ?>
</table>

<h3>4. Фибоначчийн эхний 10 тоо</h3>

<p>
    <?= implode(", ", $fibonacci) ?>
</p>

<?php include 'footer.php'; ?>
