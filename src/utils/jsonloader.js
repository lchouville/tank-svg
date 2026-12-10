export function loadJSON(filename) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', filename, true);
        xhr.responseType = 'json';
        xhr.onload = () => {
            if (xhr.status === 200) {
                resolve(xhr.response);
            } else {
                reject(new Error(`Failed to load JSON file: ${xhr.status}`));
            }
        };
        xhr.onerror = () => {
            reject(new Error('Network error while loading JSON file.'));
        };
        xhr.send();
    });
}