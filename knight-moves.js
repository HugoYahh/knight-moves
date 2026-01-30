function knightMoves(start,arrival){
    if(checkCoord(start) && checkCoord(arrival)){
        let queue =[]
        let visited=[]
        let parent=[]
        visited.push(start)
        queue.push(start)
        while(queue.length>0 && !checkIncludes(visited,arrival)){
            let current = queue.shift()
            let currentX = current[0]
            let currentY=current[1]
            const moves = [
                [2, 1], [2, -1], [-2, 1], [-2, -1],
                [1, 2], [1, -2], [-1, 2], [-1, -2]
            ];

            for(let move of moves){
                let newX = currentX + move[0];
                let newY = currentY +move[1];
                let next = [newX,newY];

                if(checkCoord(next) && !checkIncludes(visited,next)){
                    queue.push(next)
                    visited.push(next)
                    parent.push({
                        pos:next,
                        parent:current
                    })
                }

            }

        }

        let result = []
        result.push(arrival)
        while(result[result.length-1][0]!==start[0] || result[result.length-1][1]==start[1]){
            let current = result[result.length-1]
            let parentObj = parent.find(obj =>
                obj.pos[0]===current[0] && obj.pos[1]===current[1]
            );
            if(parentObj){
                result.push(parentObj.parent);
            } else{
                break;
            }
        }
        result.reverse();
        let moveCompteur = result.length -1 ;
        console.log("You made it in "+moveCompteur+" moves ! Here is your path\n")
        console.log(result)
        return result;
    }
}

function checkCoord(coord){
    if(coord[0]>7 || coord[0]<0 || coord[1]>7 || coord[1]<0){
        return false;
    }
    return true;
}

function checkIncludes(visited, value){
    let result = false;
    for(let i = 0; i<visited.length && !result ;i++){
        if(visited[i][0]===value[0] && visited[i][1]===value[1]){
            result = true;
        }
    }
    return result;
}
let start = [0,0]
let arrival = [7,7]
knightMoves(start,arrival)