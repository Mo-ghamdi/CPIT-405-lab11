<?php
// Student ID: 2338595 | Name: Mohamad Alghamdi

$students = require __DIR__ . '/students.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

try {
    echo json_encode($students, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
} catch (JsonException $exception) {
    http_response_code(500);
    echo json_encode(['error' => 'The student data could not be encoded as JSON.']);
}
