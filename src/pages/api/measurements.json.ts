import measurements from '../../data/measurements.json'
export function GET(){
 return Response.json(measurements)
}
