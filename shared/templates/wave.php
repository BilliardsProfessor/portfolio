<svg class="wave" viewBox="0 0 300 145" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width=".65" opacity=".58"><?php
$start = $i * 300 * (22.75 / 21.75);
for ($k = 0; $k < 34; $k++) {
    $points = '';
    for ($x = 0; $x <= 300; $x += 3) {
        $position = $start + $x;
        $y = 47 + $k * 2.6 + 24 * sin($position / 64 + $k * .095) + 13 * cos($position / 37 + $k * .04);
        $points .= $x . ',' . number_format($y, 1, '.', '') . ' ';
    }
    echo '<polyline points="' . $points . '"/>';
}
?></svg>