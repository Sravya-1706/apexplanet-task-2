<?php

$existingUsers = ["admin", "sravya", "john", "apex"];

$username = strtolower($_GET['username']);

if (in_array($username, $existingUsers)) {
    echo "Username already exists";
} else {
    echo "Username available";
}

?>