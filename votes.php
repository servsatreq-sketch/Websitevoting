
<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST');
header('Access-Control-Allow-Headers: Content-Type');

$file = 'votes.json';

if (!file_exists($file)) {
    file_put_contents($file, json_encode([]));
}

$fileContent = file_get_contents($file);
$currentData = json_decode($fileContent, true);
if ($currentData === null) $currentData = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (isset($input['id']) && isset($input['value'])) {
        $id = $input['id'];
        $value = (int)$input['value'];
        // Use array_key_exists to allow for null explicitly sent from JS
        $oldValue = array_key_exists('oldValue', $input) ? $input['oldValue'] : null;

        if (!isset($currentData[$id])) {
            $currentData[$id] = ['sum' => 0, 'count' => 0];
        }

        if ($oldValue !== null) {
            // Re-voting: Subtract the old score, add the new one. Count remains the same.
            $currentData[$id]['sum'] = ($currentData[$id]['sum'] - (int)$oldValue) + $value;
        } else {
            // Truly new vote: Add to sum and increment the count.
            $currentData[$id]['sum'] += $value;
            $currentData[$id]['count'] += 1;
        }

        file_put_contents($file, json_encode($currentData));
        echo json_encode(['status' => 'success', 'data' => $currentData[$id]]);
    } else {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'Invalid input keys']);
    }
} else {
    echo json_encode($currentData);
}
?>
