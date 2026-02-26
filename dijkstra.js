// Implémentation de l'algorithme de Dijkstra

function dijkstra(graph, start) {

    const distances = {};
    const visited = new Set();

    // Initialisation des distances
    for (let vertex in graph) {
        distances[vertex] = Infinity;
    }

    distances[start] = 0;

    while (true) {

        // Trouver le sommet non visité avec la plus petite distance
        let closestVertex = null;
        let smallestDistance = Infinity;

        for (let vertex in distances) {
            if (!visited.has(vertex) && distances[vertex] < smallestDistance) {
                smallestDistance = distances[vertex];
                closestVertex = vertex;
            }
        }

        // Si aucun sommet trouvé, on arrête
        if (closestVertex === null) {
            break;
        }

        // Marquer comme visité
        visited.add(closestVertex);

        // Mettre à jour les voisins
        for (let neighbor in graph[closestVertex]) {
            let weight = graph[closestVertex][neighbor];
            let newDistance = distances[closestVertex] + weight;

            if (newDistance < distances[neighbor]) {
                distances[neighbor] = newDistance;
            }
        }
    }

    return distances;
}


// ======================
// TEST DU PROGRAMME
// ======================

const graph = {
   'A': { 'B': 4, 'C': 2 },
   'B': { 'A': 4, 'C': 5, 'D': 10 },
   'C': { 'A': 2, 'B': 5, 'D': 3 },
   'D': { 'B': 10, 'C': 3 }
};

const result = dijkstra(graph, 'A');

console.log("Distances les plus courtes depuis A :");
console.log(result);