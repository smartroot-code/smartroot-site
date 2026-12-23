<?php
// Servidor MCP somente leitura (Streamable HTTP, sem sessão)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $origin !== 'https://smartroot.com.br') { http_response_code(403); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Allow: POST'); http_response_code(405); exit; }

function reply($id, $key, $value) {
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['jsonrpc' => '2.0', 'id' => $id, $key => $value], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

$raw = file_get_contents('php://input', false, null, 0, 65536);
$req = json_decode($raw, true);
if (!is_array($req)) reply(null, 'error', ['code' => -32700, 'message' => 'Parse error']);
if (!isset($req['method'])) reply($req['id'] ?? null, 'error', ['code' => -32600, 'message' => 'Invalid Request']);
if (!array_key_exists('id', $req)) { http_response_code(202); exit; } // notificações

$id = $req['id'];
$tool = [
    'name' => 'get_company_info',
    'description' => 'Retorna produtos, serviços e contato da SmartRoot.',
    'inputSchema' => ['type' => 'object', 'properties' => new stdClass()],
    'annotations' => ['readOnlyHint' => true],
];

switch ($req['method']) {
    case 'initialize':
        $asked = $req['params']['protocolVersion'] ?? '';
        $supported = ['2025-03-26', '2025-06-18', '2025-11-25'];
        reply($id, 'result', [
            'protocolVersion' => in_array($asked, $supported, true) ? $asked : '2025-11-25',
            'capabilities' => ['tools' => new stdClass()],
            'serverInfo' => ['name' => 'smartroot', 'version' => '1.0.0'],
        ]);
    case 'ping':
        reply($id, 'result', new stdClass());
    case 'tools/list':
        reply($id, 'result', ['tools' => [$tool]]);
    case 'tools/call':
        if (($req['params']['name'] ?? '') !== $tool['name'])
            reply($id, 'error', ['code' => -32602, 'message' => 'Unknown tool']);
        reply($id, 'result', ['content' => [['type' => 'text', 'text' => file_get_contents(__DIR__ . '/llms.txt')]]]);
    default:
        reply($id, 'error', ['code' => -32601, 'message' => 'Method not found']);
}
