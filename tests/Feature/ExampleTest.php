<?php

test('returns a successful response', function () {
    $response = $this->get(route('presentations.index'));

    $response->assertOk();
});
