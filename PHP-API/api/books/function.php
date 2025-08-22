<?php
    require '../../inc/dbconn.php';
    function getBooksLists(){
        // fetch the books data

        global $conn; // conn varible from dbconn
        $query = "SELECT * FROM books";
        
        $query_run = mysqli_query($conn, $query);

        if($query_run){
            // if there is some result
            if(mysqli_num_rows($query_run)>0){
                $res = mysqli_fetch_all($query_run, MYSQLI_ASSOC);

                $data = [
                    'status' => 200,
                    'message' => 'Book list fetched successfully',
                    'result' => $res,
                ];
                header("HTTP/1.o 200 OK"); // this will be shown in header
                echo json_encode($data);
            }
            else{
                $data = [
                    'status' => 404,
                    'message' => 'No book found',
                ];
                header("HTTP/1.o 404 No book found"); // this will be shown in header
                return json_encode($data);
            }
        }
        else{
            $data = [
                'status' => 500,
                'message' => 'Internal server error',
            ];
            header("HTTP/1.0 500 Internal Server Error"); // this will be shown in header
            return json_encode($data);
        }

    }

?>