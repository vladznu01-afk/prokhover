**Graph theory** is the branch of mathematics that studies connections between objects. Take a city map. Keep just the pieces of land and the bridges between them, and you can prove that some walks are impossible without measuring a single distance.

## Seven bridges, one walk

In the 18th century, seven bridges connected four areas of land in Königsberg, a city on the River Pregel known today as Kaliningrad. Imagine standing by the river. You can start anywhere and finish anywhere. The one rule is to **cross each bridge exactly once**. You can return to the same bank as often as you like. [The original problem](https://www.cantab.net/users/michael.behrend/repubs/maze_maths/pages/euler_en.html)

![Schematic map. Bridges 1 and 2 connect A to B, 3 and 4 connect B to C, 5 joins B to D, and 6 and 7 link D to the banks A and C.](/articles/graph-theory/diagrams/map.svg)

From bank A, you could cross bridge 1 to B and return to A by bridge 2. Two bridges down and you’re back where you started. Where next? Only bridge 6 is left at A. It takes you to D, where you have a choice between 5 and 7.

## Turning the map into a graph

In 1735, the mathematician **Leonhard Euler** presented his solution to the St. Petersburg Academy of Sciences. His paper appeared in 1741. Euler assigned letters to the areas of land and recorded walks as sequences of letters. Today we can illustrate his reasoning with dots and lines. [Euler’s paper in the University of the Pacific archive](https://scholarlycommons.pacific.edu/euler-works/53/)

Turn each piece of land into a dot called a **vertex** and each bridge into a line called an **edge**. Together they form a **graph**. The bend in the river has disappeared, but the two separate crossings from A to B remain. Draw just one line between those vertices and you lose a whole bridge. Edges with the same endpoints are **parallel edges**. A graph that allows them is a **multigraph**. [Vertices and edges](https://discrete.openmathbooks.org/dmoi3/sec_gt-intro.html)

Pick a starting vertex, then select the numbers of the available bridges. A check mark shows a bridge you’ve crossed. Leave bridge 5 open for now.

<div class="bridge-game">
  <div class="bridge-board">
    <img src="/articles/graph-theory/diagrams/bridges.svg" alt="Seven bridges. Two edges each join A to B and B to C. D connects once to each other vertex." width="720" height="480">
  </div>
  <output class="bridge-status" aria-live="polite"></output>
  <div class="bridge-controls" hidden>
    <button type="button" data-undo>Undo move</button>
    <button type="button" data-reset>Restart</button>
    <label><input type="checkbox"> Close bridge 5</label>
  </div>
</div>

## Why a bridge always gets left over

Imagine passing through D on your way from A to C. Bridge 6 gets you in and bridge 7 gets you out. That makes a pair. Bridge 5 has no partner. If you use it to enter D later, there’s no unused bridge to take you out.

The number of ends of edges at a vertex is its **degree**. Three bridges meet at D, so its degree is three. The gold circles show the degrees. Check them against the map.

![A, C and D each have degree three. Five edge ends meet at B.](/articles/graph-theory/diagrams/degrees.svg)

In the middle of a walk, every arrival needs a departure. Only the first departure and the final arrival can go unpaired. So a walk that uses each edge exactly once and finishes somewhere new needs exactly two vertices of odd degree. If you finish where you started, every degree must be even.

Our map has **four** odd vertices. Whichever two you choose as endpoints, two others still have an unpaired crossing. That rules out every possible walk in one go.

There’s a quick way to check the drawing. The degrees add up to **3 + 5 + 3 + 3 = 14**. We counted each bridge twice, once at each end. Divide by two and we’re back to seven bridges.

## What if bridge 5 closes?

Before moving, predict which two vertices will change from odd to even. Close bridge 5 in the puzzle above, then check your prediction.

<details>
<summary>Which vertices changed parity?</summary>
<p>Remove the crossing between B and D. The degree of B drops from five to four and that of D from three to two. Only A and C are odd. All four areas are still connected. Try closing bridge 5 in the puzzle above and crossing the remaining six, starting at A.</p>
</details>

![A walk across six bridges goes from A through B back to A, then through D to C, and through B back to C.](/articles/graph-theory/diagrams/solution.svg)

One solution uses bridges **1 → 2 → 6 → 7 → 3 → 4**. You visit A, B and C more than once, but use each edge exactly once. This is an **Euler trail**. A trail that uses every edge once and returns to its starting point is an **Euler circuit**.

There’s an exact test for graphs with no arrows. As long as all the vertices with edges belong to one connected piece, two odd vertices guarantee an open Euler trail, and zero guarantee an Euler circuit. Why does connectivity matter? Draw two separate triangles. Every vertex has degree two, but there’s no way to walk from one triangle to the other. [The Euler trail criterion](https://discrete.openmathbooks.org/dmoi3/sec_paths.html)

## A courier’s choice between two roads and seven minutes

The courier can skip roads. Now the goal is to reach one destination in the least time. The number of odd vertices no longer decides the answer.

Let’s change the question. In an imaginary town, a courier is taking an order from depot P to customer T. Vertices now stand for addresses and intersections, and edges represent stretches of road. The courier can skip entire streets.

![The solid route P to Q to T uses two stretches of road.](/articles/graph-theory/diagrams/stops.svg)

If we count road segments, **P → Q → T** wins. In one step from P we can reach Q and R. In a second step we can get from Q to T or from R to S. This is **breadth-first search**. It checks all the neighbors of the starting point, then new vertices two steps away, and so on. When we first discover our destination, we know the fewest edges needed to reach it. [How breadth-first search works](https://cp-algorithms.com/graph/breadth-first-search.html)

What if there’s a traffic jam on the first road? Let’s label each road with its travel time in minutes. A number assigned to an edge is its **weight**. We now have a weighted graph.

![The two roads via Q take 8 plus 4 minutes. Via R and S the times add up to 2 plus 2 plus 3, or seven minutes.](/articles/graph-theory/diagrams/time.svg)

The two roads through Q take **8 + 4 = 12 minutes**. The three through R and S take **2 + 2 + 3 = 7 minutes**. How do we know there’s no faster route?

## How Dijkstra’s algorithm updates travel times

For roads with nonnegative weights we can use **Dijkstra’s algorithm**. It keeps track of the best time found so far from the start to each vertex. Among the vertices still to process, it picks the one with the lowest known time and checks whether going through it improves the times to its neighbors. [Dijkstra’s algorithm and why it works](https://cp-algorithms.com/graph/dijkstra.html)

1. **From P**, we can reach R in 2 minutes and Q in 8. Check R first.
2. **Via R**, we reach S in 2 + 2 = 4 minutes. Four beats eight, so S is next.
3. **Via S**, we find a route to T in 4 + 3 = 7 minutes. We also discover that we can reach Q in 4 + 1 = 5 minutes instead of eight.
4. **Via Q**, the trip to the customer would take 5 + 4 = 9 minutes. Keep the earlier seven. T is now next in line, and its time is final.

Notice what happened in step three. We had already found the customer, yet we still checked Q. In a weighted graph the first route we find to a destination can be slower than one we discover later.

## What one arrow changes

![Traffic between T and S can only travel toward S. The highlighted detour P to R to S to Q to T takes nine minutes.](/articles/graph-theory/diagrams/detour.svg)

Suppose the road between S and T becomes a one-way street **from T to S**. The arrow shows the permitted direction. A directed edge like this is called an **arc**. All other roads still run both ways. The shortcut from S to T is gone, but we can use the detour through Q that we found earlier. The order arrives in **9 minutes**. On the way back, the courier can still reach the depot in seven. [How directed edges work](https://algs4.cs.princeton.edu/42digraph/)

## Which roads can close without breaking the network?

Restore two-way traffic. During repairs, the town wants to keep as few roads open as possible while allowing travel between every pair of vertices. Find the triangle formed by Q, S and T.

![The roads Q to S, S to T and T to Q form a cycle. Q and T are connected directly and via S.](/articles/graph-theory/diagrams/cycle.svg)

The closed path **Q → S → T → Q** is an example of a **cycle**. Close Q to T. The two endpoints are still connected via S. Now we can close P to Q as well because P still connects to Q through R and S.

![A tree with five vertices and four edges. A road from P leads through R to S, where it branches toward Q and T.](/articles/graph-theory/diagrams/tree.svg)

The result is a connected graph with no cycles, a **tree**. It includes every original vertex, so it’s a **spanning tree**. Between any two vertices there’s exactly one path that never repeats a vertex. Close R to S and the depot is cut off from the customer. A tree with five vertices always has four edges. A tree with n vertices has **n − 1**. [Properties of trees](https://discrete.openmathbooks.org/dmoi3/sec_trees.html)

What counts as a vertex depends on the question. In Königsberg an entire riverbank fit into a single dot because only the crossings mattered. The courier needed individual intersections, travel times and directions. When the town just wanted to keep everyone connected during repairs, we could erase the numbers again.

Related reading — [How America’s main highways are numbered](/article/us-highway-numbering).

If a street grid forces you to travel along two sides of each block, can smaller blocks make your route as short as the diagonal? Try the [staircase paradox](/article/mathematical-paradoxes).
