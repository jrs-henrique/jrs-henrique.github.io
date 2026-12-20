import numpy as np
import random
from math import inf


class Particle:
    """
    Represents a particle of the Particle Swarm Optimization algorithm.
    """
    def __init__(self, lower_bound, upper_bound):
        """
        Creates a particle of the Particle Swarm Optimization algorithm.

        :param lower_bound: lower bound of the particle position.
        :type lower_bound: numpy array.
        :param upper_bound: upper bound of the particle position.
        :type upper_bound: numpy array.
        """
        self.lower_bound = lower_bound 
        self.upper_bound = upper_bound 
        self.position = np.zeros(np.size(lower_bound))
        self.velocity = np.zeros(np.size(lower_bound)) 
        self.best = None
        self.best_value = -inf
class ParticleSwarmOptimization:
    """
    Represents the Particle Swarm Optimization algorithm.
    Hyperparameters:
        inertia_weight: inertia weight.
        cognitive_parameter: cognitive parameter.
        social_parameter: social parameter.

    :param hyperparams: hyperparameters used by Particle Swarm Optimization.
    :type hyperparams: Params.
    :param lower_bound: lower bound of particle position.
    :type lower_bound: numpy array.
    :param upper_bound: upper bound of particle position.
    :type upper_bound: numpy array.
    """
    def __init__(self, hyperparams, lower_bound, upper_bound):
        # Todo: implement

        self.lower_bound = lower_bound
        self.upper_bound = upper_bound
        self.hyperparams = hyperparams
        self.best_global = None 
        self.best_global_value = -inf
        self.i = 0
        self.particles = []
        for j in range(self.hyperparams.num_particles):
            self.particles.append(Particle(lower_bound, upper_bound))
        
        self.delta = upper_bound - lower_bound
        for i in range(len(self.particles)):
            self.particles[i].position = np.random.uniform(lower_bound, upper_bound)
            self.particles[i].velocity = np.random.uniform(-self.delta, self.delta)    

    def get_best_position(self):
        """
        Obtains the best position so far found by the algorithm.
        :return: the best position.
        :rtype: numpy array.
        """
        
        return self.best_global

    def get_best_value(self):
        """
        Obtains the value of the best position so far found by the algorithm.

        :return: value of the best position.
        :rtype: float.
        """
        
        return self.best_global_value

    def get_position_to_evaluate(self):
        """
        Obtains a new position to evaluate.
        :return: position to evaluate.
        :rtype: numpy array.
        """
        
        return self.particles[self.i].position  

    def advance_generation(self):
        """
        Advances the generation of particles. Auxiliary method to be used by notify_evaluation().
        """
        self.i = 0
        w = self.hyperparams.inertia_weight
        phip = self.hyperparams.cognitive_parameter
        phig = self.hyperparams.social_parameter
        for particle in self.particles:
            rp = random.uniform(0.0,1.0)
            rg = random.uniform(0.0,1.0)
            particle.velocity =  w * particle.velocity + phip * rp * (particle.best - particle.position) + phig * rg * (self.best_global - particle.position) 
            particle.position = particle.position + particle.velocity
            particle.position = np.minimum(np.maximum(particle.position, self.lower_bound), self.upper_bound)
            particle.velocity = np.minimum(np.maximum(particle.velocity, -self.delta), self.delta)
            
           

    def notify_evaluation(self, value):
        """
        Notifies the algorithm that a particle position evaluation was completed.

        :param value: quality of the particle position.
        :type value: float.
        """

        if value > self.particles[self.i].best_value:
            self.particles[self.i].best_value = value
            self.particles[self.i].best = self.particles[self.i].position
            if value > self.best_global_value:
                self.best_global_value = value
                self.best_global = self.particles[self.i].position
        self.i = self.i + 1
        if self.i == self.hyperparams.num_particles:
            self.advance_generation()


        


