function controlador = projetarControladorHorizontalBusca(requisitosX, requisitosTheta, planta)
% Same grid search as the vertical loop, but the real step response now
% includes the pitch loop dynamics.
N = 20;
trs = linspace(0.8 * requisitosX.tr, 1.2 * requisitosX.tr, N);
Mps = linspace(0.8 * requisitosX.Mp, 1.2 * requisitosX.Mp, N);
controladorTheta = projetarControladorArfagem(requisitosTheta, planta);

minJ = inf;
for i = 1:N
    for j = 1:N
        req.tr = trs(i);
        req.Mp = Mps(j);
        c = projetarControladorHorizontalAnalitico(req, planta);
        malha = obterMalhaHorizontal(c, controladorTheta, planta);
        info = stepinfo(malha, 'RiseTimeLimits', [0, 1]);
        J_ij = abs(requisitosX.tr - info.RiseTime) / requisitosX.tr ...
             + abs(requisitosX.Mp - info.Overshoot/100) / requisitosX.Mp;
        if J_ij < minJ
            minJ = J_ij;
            controlador = c;
        end
    end
end

end
