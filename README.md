# Northbound

A third-person winter driving game on a long, two-way mountain highway

## Play

Open the GitHub Pages site and choose Start Driving

- W or Up Arrow accelerates
- S or Down Arrow brakes and reverses
- A and D or the arrow keys steer the front wheels
- Space applies the handbrake
- C switches between chase and cockpit views
- Escape pauses the drive

Drive the winding Pine Ridge road, pass traffic, keep off the snowy shoulders, and break roadside objects. The vehicle has a selectable paint finish in the garage.

## World

- One two-way highway with a center line and continuous guardrails
- Long winding route with changing road curves and snowy terrain
- Oncoming and same-direction traffic
- Forested mountain scenery, cabins, decorated trees, holiday lights, and falling snow
- Breakable roadside crates, signs, and holiday cache props
- Vehicle damage, skid marks, guardrail impacts, and a minimap

## Driving model

The car moves independently in world space. Throttle changes speed, steering changes the front wheel angle, and the bicycle model converts steering angle and speed into yaw. Tire grip limits cornering force, the handbrake reduces grip, and snowy shoulders reduce traction. The road does not steer the vehicle for you.

Built as a single HTML page using Three.js and vanilla JavaScript.
