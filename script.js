window.onload = () => {

    let db;
    let reqDB = indexedDB.open('DB', 1);

    let Books = [
        { id: 1, titulo: 'Iliada', autor: 'Homero' },
        { id: 2, titulo: 'Odisseia', autor: 'Homero' },
    ];

    console.log("Tests\n\n")

    reqDB.onerror = (e) => {
        console.log(`Error: ${reqDB.error}`);
    }

    reqDB.onsuccess = (e) => {
        console.log(`DB connected!`);
        db = reqDB.result;

        console.log('Connection informations: \n\n')
        console.log(db)
    }

    reqDB.onupgradeneeded = (e) => {

        db = e.target.result;

        console.log(db)

        if (!db.objectStoreNames.contains('Books'))
            db.createObjectStore('Books', { keyPath: 'id' })
    }

    submitButton.onclick = (e) => {

        let Book = {
            id: bookID.value,
            title: title.value,
            author:  author.value
        };

        let transactionDB = db.transaction(['Books'], 'readwrite');
        let BooksOS = transactionDB.objectStore('Books')
        console.log(Book);
    }

}
