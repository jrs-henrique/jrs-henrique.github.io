function G = questao3(J, b, R, L, Kt)
% Motor:  J*th'' + b*th' = Kt*i,   V = L*i' + R*i + Kt*th'
% G(s) = Theta/V = Kt / ( s * ((J s + b)(L s + R) + Kt^2) )
G = tf(Kt, [J*L, J*R + b*L, b*R + Kt^2, 0]);
end
