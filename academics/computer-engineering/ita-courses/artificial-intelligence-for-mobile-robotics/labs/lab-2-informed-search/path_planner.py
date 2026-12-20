from grid import Node, NodeGrid
from math import inf
import heapq


class PathPlanner(object):
    """
    Represents a path planner, which may use Dijkstra, Greedy Search or A* to plan a path.
    """
    def __init__(self, cost_map):
        """
        Creates a new path planner for a given cost map.

        :param cost_map: cost used in this path planner.
        :type cost_map: CostMap.
        """
        self.cost_map = cost_map
        self.node_grid = NodeGrid(cost_map)

    @staticmethod
    def construct_path(goal_node):
        """
        Extracts the path after a planning was executed.

        :param goal_node: node of the grid where the goal was found.
        :type goal_node: Node.
        :return: the path as a sequence of (x, y) positions: [(x1,y1),(x2,y2),(x3,y3),...,(xn,yn)].
        :rtype: list of tuples.
        """
        node = goal_node
        # Since we are going from the goal node to the start node following the parents, we
        # are transversing the path in reverse
        reversed_path = []
        while node is not None:
            reversed_path.append(node.get_position())
            node = node.parent
        return reversed_path[::-1]  # This syntax creates the reverse list

    def dijkstra(self, start_position, goal_position):
        """
        Plans a path using the Dijkstra algorithm.

        :param start_position: position where the planning stars as a tuple (x, y).
        :type start_position: tuple.
        :param goal_position: goal position of the planning as a tuple (x, y).
        :type goal_position: tuple.
        :return: the path as a sequence of positions and the path cost.
        :rtype: list of tuples and float.
        """
		# Todo: implement the Dijkstra algorithm
		# The first return is the path as sequence of tuples (as returned by the method construct_path())
		# The second return is the cost of the path

        pq = []
        start = self.node_grid.get_node(start_position[0],start_position[1]) 
        goal = self.node_grid.get_node(goal_position[0],goal_position[1]) 
        start.g = 0 
        start.f = 0 

        heapq.heappush(pq, (start.f, start))
        while not len(pq) == 0:
            _, node = heapq.heappop(pq)

            if node.closed: 
                continue

            node.closed = True

            if node == goal:
                path = self.construct_path(goal)  
                aux = goal.g 
                self.node_grid.reset()
                return path, aux
                
            for successor in self.node_grid.get_successors(node.get_position()[0], node.get_position()[1]): 
                node_successor =self.node_grid.get_node(*successor)
                if node_successor.closed:
                    continue
                if node_successor.f > node.f + self.cost_map.get_edge_cost(node.get_position(), node_successor.get_position()):
                    node_successor.g = node.g + self.cost_map.get_edge_cost(node.get_position(), node_successor.get_position())
                    node_successor.f = node_successor.g 
                    node_successor.parent = node
                    heapq.heappush(pq, (node_successor.f, node_successor))

    def greedy(self, start_position, goal_position):
        """
        Plans a path using greedy search.

        :param start_position: position where the planning stars as a tuple (x, y).
        :type start_position: tuple.
        :param goal_position: goal position of the planning as a tuple (x, y).
        :type goal_position: tuple.
        :return: the path as a sequence of positions and the path cost.
        :rtype: list of tuples and float.
        """
		# Todo: implement the Greedy Search algorithm
		# The first return is the path as sequence of tuples (as returned by the method construct_path())
		# The second return is the cost of the path

        pq = []
        start = self.node_grid.get_node(start_position[0],start_position[1]) 
        goal = self.node_grid.get_node(goal_position[0],goal_position[1]) 
        start.h = start.distance_to(goal_position[0], goal_position[1])
        start.g = 0 
        start.f = start.h + start.g 
        
        heapq.heappush(pq, (start.f, start))

        while not len(pq) == 0:
            _, node = heapq.heappop(pq)

            if node.closed: 
                continue 
            node.closed = True
            
            if node == goal:
                path = self.construct_path(goal)  
                aux = goal.g 
                self.node_grid.reset()
                return path, aux

            for successor in self.node_grid.get_successors(node.get_position()[0], node.get_position()[1]): 
                node_successor =self.node_grid.get_node(*successor)
                if node_successor.closed:
                    continue
                node_successor.parent = node
                node_successor.h = node_successor.distance_to(goal_position[0], goal_position[1])
                node_successor.g = node.g + self.cost_map.get_edge_cost(node.get_position(), node_successor.get_position()) 
                node_successor.f = node_successor.h  
                heapq.heappush(pq, (node_successor.f, node_successor))
        

    def a_star(self, start_position, goal_position):
        """
        Plans a path using A*.

        :param start_position: position where the planning stars as a tuple (x, y).
        :type start_position: tuple.
        :param goal_position: goal position of the planning as a tuple (x, y).
        :type goal_position: tuple.
        :return: the path as a sequence of positions and the path cost.
        :rtype: list of tuples and float.
        """
		# Todo: implement the A* algorithm
		# The first return is the path as sequence of tuples (as returned by the method construct_path())
		# The second return is the cost of the path

        pq = []
        self.node_grid.reset()
        start = self.node_grid.get_node(*start_position) 
        goal = self.node_grid.get_node(*goal_position) 
        start.g = 0
        start.h = start.distance_to(*goal_position)
        start.f = start.h + start.g 
        
        heapq.heappush(pq, (start.f, start))

        while not len(pq) == 0:
            _, node = heapq.heappop(pq)

            if node.closed: 
                continue
            node.closed = True

            if node.get_position() == goal.get_position():
                path = self.construct_path(node)  
                aux = node.g
                return path, aux
                
            for successor in self.node_grid.get_successors(node.get_position()[0], node.get_position()[1]): 
                node_successor =self.node_grid.get_node(*successor)
                if node_successor.closed:
                    continue
                if node_successor.f > node.g + node_successor.distance_to(*goal_position) + self.cost_map.get_edge_cost(node.get_position(), node_successor.get_position()):
                    node_successor.g = node.g + self.cost_map.get_edge_cost(node.get_position(), node_successor.get_position())
                    node_successor.h = node_successor.distance_to(*goal_position)  
                    node_successor.f = node_successor.g + node_successor.h
                    node_successor.parent = node
                    heapq.heappush(pq, (node_successor.f, node_successor))
        
        

