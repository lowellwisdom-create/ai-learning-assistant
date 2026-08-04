### Topic 1: Patterns, Sequences and Series
Sections: Arithmetic sequences | Geometric sequences | Sum of arithmetic series | Sum of geometric series | Sigma notation | Quadratic (second-difference) patterns

Key Points — An arithmetic sequence has a constant first difference (common difference d); the nth term is Tn = a + (n−1)d, where a is the first term. - A geometric sequence has a constant ratio r between consecutive terms; the nth term is Tn = a·r^(n−1). - The sum of the first n terms of an arithmetic series: Sn = n/2[2a + (n−1)d] = n/2(a + l), where l is the last term. - The sum of the first n terms of a geometric series: Sn = a(r^n − 1)/(r − 1) (or a(1 − r^n)/(1 − r)); for an infinite geometric series to converge to a finite sum, |r| < 1, and then S∞ = a/(1 − r). - Sigma notation Σ compactly represents a sum of a sequence of terms following a given rule, with lower and upper limits showing the first and last term numbers. - A quadratic (second-difference) sequence has a constant second difference; its nth term has the form Tn = an² + bn + c, found by setting up simultaneous equations from known terms.

Sample revision Q&A:
- Q1. The 2nd term of a geometric sequence is −4 and the 5th term is 32. Find the common ratio and the first term. A: T2 = ar = −4; T5 = ar⁴ = 32. Dividing: r³ = 32/−4 = −8, so r = −2. Then a(−2) = −4, so a = 2.
- Q2. Find the sum of the arithmetic series 3 + 7 + 11 + … + 39. A: a = 3, d = 4, l = 39. Number of terms: 39 = 3 + (n−1)(4) → n = 10. Sn = n/2(a+l) = 10/2(3+39) = 5×42 = 210.
- Q3. For what values of r does the geometric series a + ar + ar² + … converge, and what is its sum to infinity? A: The series converges when −1 < r < 1 (r ≠ 0 needed for a genuine geometric series); the sum to infinity is S∞ = a/(1−r).


### Topic 2: Functions and Inverse Functions
Sections: Functions (domain, range, notation) | Inverse functions | Restricting domains for invertibility

Key Points — A function assigns exactly one output value to each input value in its domain; the range is the set of all resulting output values. - The inverse of a function f, written f⁻¹, "undoes" f: if f(a) = b, then f⁻¹(b) = a. To find f⁻¹ algebraically: swap x and y in y = f(x), then make y the subject again. - A function only has a true inverse function (rather than just an inverse relation) if it is one-to-one; many-to-one functions (e.g. y = x²) need their domain restricted for the inverse to also be a function. - The graph of f⁻¹ is the reflection of the graph of f in the line y = x. - The domain of f becomes the range of f⁻¹, and the range of f becomes the domain of f⁻¹.

Sample revision Q&A:
- Q1. Determine the inverse of f(x) = 2x + 3. A: Let y = 2x+3. Swap: x = 2y+3 → y = (x−3)/2. So f⁻¹(x) = (x−3)/2.
- Q2. Explain why y = x² (for all real x) does not have an inverse function, and how this can be resolved. A: y = x² is many-to-one (e.g. both x = 2 and x = −2 give y = 4), so its "inverse" would assign two outputs to one input, which is not a function. Restricting the domain (e.g. to x ≥ 0) makes the original function one-to-one, so a valid inverse function can then be defined.
- Q3. How is the graph of f⁻¹(x) related to the graph of f(x)? A: The graph of f⁻¹ is the reflection of the graph of f in the line y = x.


### Topic 3: Exponential and Logarithmic Functions
Sections: Laws of exponents | Exponential functions and graphs | Logarithms and the laws of logarithms | Logarithmic functions and graphs | Solving exponential/log equations

Key Points — Laws of exponents: aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1; a⁻ⁿ = 1/aⁿ; a^(1/n) = ⁿ√a. - An exponential function y = a·bˣ (b > 0, b ≠ 1) has a horizontal asymptote and shows rapid growth (b > 1) or decay (0 < b < 1). - A logarithm is the inverse operation of exponentiation: logb(x) = y means bʸ = x. - Laws of logarithms: logb(mn) = logb(m) + logb(n); logb(m/n) = logb(m) − logb(n); logb(mⁿ) = n·logb(m); logb(b) = 1; logb(1) = 0. - Change of base: logb(x) = log(x)/log(b) (using any convenient base, e.g. base 10 on a calculator). - To solve an equation with the unknown in the exponent, take logarithms of both sides and use the power law to bring the exponent down.

Sample revision Q&A:
- Q1. Solve for x: 3^(x+1) = 20. A: Take logs of both sides: (x+1)log3 = log20 → x+1 = log20/log3 ≈ 2.727 → x ≈ 1.727.
- Q2. Simplify log₂(8) + log₂(4) − log₂(2) using the laws of logarithms. A: log₂(8)=3, log₂(4)=2, log₂(2)=1, so 3+2−1 = 4. (Alternatively: log₂(8×4/2) = log₂(16) = 4.)
- Q3. Describe the shape of the graph of y = 2ˣ and state its horizontal asymptote. A: The graph is an increasing exponential curve, passing through (0,1), rising steeply for x > 0 and approaching but never reaching y = 0 as x → −∞; its horizontal asymptote is y = 0.


### Topic 4: Finance, Growth and Decay
Sections: Simple and compound growth/decay | Annuities: formulae and derivation | Future value and present value annuities | Time periods using logarithms | Analysing investments and loans

Key Points — Simple growth/decay: A = P(1 ± i·n) (linear change over n periods). Compound growth/decay: A = P(1 ± i)ⁿ (percentage change compounds each period). - Nominal vs effective interest rates: when interest is compounded more than once a year, the effective annual rate is higher than the quoted nominal rate; effective rate = (1 + i/m)^m − 1, where m = number of compounding periods per year. - A future value annuity (regular equal payments made to build up savings) has formula F = x[(1+i)ⁿ − 1]/i. - A present value annuity (e.g. a loan being paid off by regular instalments) has formula P = x[1 − (1+i)⁻ⁿ]/i. - To find the number of time periods n in a growth/decay/annuity formula, isolate the exponential term and take logarithms of both sides. - Comparing investments/loan options generally requires converting all options to the same time basis and comparing effective interest rates or total amounts paid/received.

Sample revision Q&A:
- Q1. R5000 is invested at 8% p.a. compound interest. Calculate its value after 6 years. A: A = P(1+i)ⁿ = 5000(1.08)⁶ ≈ 5000 × 1.5869 ≈ R7934.37.
- Q2. Distinguish between simple and compound decay, giving the formula for each. A: Simple decay reduces the value by a fixed amount each period, calculated on the original principal: A = P(1 − i·n). Compound decay reduces the value by a percentage of the current (already-reduced) value each period: A = P(1 − i)ⁿ, so the decrease gets smaller in absolute terms each period.
- Q3. A loan of P is to be repaid with equal monthly instalments x over n months at monthly interest rate i. Write down the present value annuity formula linking these quantities. A: P = x[1 − (1+i)⁻ⁿ] / i.


### Topic 5: Trigonometry — Identities, Equations and Compound/Double Angles
Sections: Trigonometric ratios and reciprocal ratios | Reduction formulae | Trig identities (tan θ = sin θ/cos θ; sin²θ+cos²θ=1) | Compound angle identities | Double angle identities | Solving trig equations (general solutions)

Key Points — Basic identity: sin²θ + cos²θ = 1; quotient identity: tanθ = sinθ/cosθ. - Reduction formulae relate trig ratios of (180°±θ), (360°±θ), (−θ), etc. back to ratios of θ, using the CAST diagram to determine the correct sign in each quadrant. - Compound angle identities: sin(A±B) = sinAcosB ± cosAsinB; cos(A±B) = cosAcosB ∓ sinAsinB. - Double angle identities: sin2A = 2sinAcosA; cos2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A. - When solving trigonometric equations, always give the general solution (adding 360°·k or 180°·k, k ∈ ℤ, as appropriate for the ratio's period) unless a restricted interval is specified, in which case only solutions within that interval are given.

Sample revision Q&A:
- Q1. Solve for θ in the interval [0°, 360°]: 2sinθ − 1 = 0. A: sinθ = 0.5. Reference angle = 30°. Sine is positive in quadrants 1 and 2, so θ = 30° or θ = 180° − 30° = 150°.
- Q2. Use a double angle identity to express cos2A in terms of sinA only. A: cos2A = 1 − 2sin²A.
- Q3. Simplify sin(180° − x) using a reduction formula. A: sin(180° − x) = sin x (sine is positive in the second quadrant, and the reference angle is x).


### Topic 6: Trigonometry — Problem Solving in Two and Three Dimensions
Sections: Sine rule | Cosine rule | Area rule | Applications to bearings, elevation/depression, and 3D problems

Key Points — Sine rule: a/sinA = b/sinB = c/sinC — used when you know two angles and a side, or two sides and a non-included angle. - Cosine rule: a² = b² + c² − 2bc·cosA — used when you know three sides, or two sides and the included angle. - Area rule: Area = ½ab·sinC — the area of a triangle using two sides and the included angle. - For 3D problems, identify the relevant right-angled or general triangles within the solid, often needing to apply the sine/cosine rule in one plane to find a length that is then used in a right-angled triangle in another plane. - Angles of elevation/depression are measured from the horizontal; in bearings problems, angles are typically measured clockwise from North.

Sample revision Q&A:
- Q1. In triangle ABC, a = 8 cm, b = 10 cm, and angle C = 50°. Calculate side c using the cosine rule. A: c² = a² + b² − 2ab·cosC = 64 + 100 − 2(8)(10)cos50° = 164 − 160(0.643) ≈ 164 − 102.9 = 61.1 → c ≈ 7.82 cm.
- Q2. State when you should use the sine rule rather than the cosine rule. A: The sine rule is used when you know two angles and any side (AAS/ASA), or two sides and a non-included angle (SSA, being careful of the ambiguous case); the cosine rule is used when you know all three sides (SSS) or two sides and the included angle (SAS).
- Q3. Explain what is meant by the "angle of elevation" in a 3D trigonometry problem. A: The angle of elevation is the angle measured upward from the horizontal to the line of sight towards an object that is higher than the observer.


### Topic 7: Polynomials — Factor and Remainder Theorems
Sections: Factorising third-degree (cubic) polynomials | Solving cubic equations using the remainder and factor theorems

Key Points — The remainder theorem: if a polynomial f(x) is divided by (x − a), the remainder is f(a). - The factor theorem: (x − a) is a factor of f(x) if and only if f(a) = 0. - To factorise a cubic, use trial values (usually factors of the constant term) to find a root a such that f(a) = 0, confirm (x − a) is a factor, then divide f(x) by (x − a) using long division or inspection to find the remaining quadratic factor, which can then be factorised (or solved with the quadratic formula) further. - Once fully factorised, a cubic equation f(x) = 0 can be solved by setting each factor equal to zero.

Sample revision Q&A:
- Q1. Show that (x − 2) is a factor of f(x) = x³ − 3x² − 4x + 12, and hence fully factorise f(x). A: f(2) = 8 − 12 − 8 + 12 = 0, so (x−2) is a factor. Dividing gives f(x) = (x−2)(x² − x − 6) = (x−2)(x−3)(x+2).
- Q2. Solve x³ − 6x² + 11x − 6 = 0. A: Testing x=1: 1−6+11−6=0, so (x−1) is a factor. Dividing: x³−6x²+11x−6 = (x−1)(x²−5x+6) = (x−1)(x−2)(x−3). Solutions: x = 1, 2, 3.
- Q3. State the remainder theorem and use it to find the remainder when x³ + 2x² − 5x + 1 is divided by (x + 3). A: The remainder theorem states the remainder when f(x) is divided by (x−a) is f(a). Here a = −3: f(−3) = −27+18+15+1 = 7, so the remainder is 7.


### Topic 8: Differential Calculus — Limits, Derivatives from First Principles & Differentiation Rules
Sections: Limits | The derivative as a limit | Differentiation from first principles | Rules for differentiation

Key Points — The derivative of a function f at a point measures the instantaneous rate of change (gradient of the tangent) at that point, defined as f'(x) = lim(h→0) [f(x+h) − f(x)] / h — this is "differentiation from first principles." - Standard rules: for f(x) = xⁿ, f'(x) = n·xⁿ⁻¹ (power rule); the derivative of a constant is 0; the derivative of a sum/difference is the sum/difference of the derivatives; constants factor out: d/dx[k·f(x)] = k·f'(x). - Notation: f'(x), dy/dx, and Dx[f(x)] are all common notations for the derivative. - Limits describe the value a function approaches as x approaches a particular value, even if the function is undefined exactly at that value (important for justifying the derivative definition, since h → 0 but h ≠ 0).

Sample revision Q&A:
- Q1. Differentiate f(x) = x³ from first principles. A: f'(x) = lim(h→0)[(x+h)³ − x³]/h = lim(h→0)[3x²h + 3xh² + h³]/h = lim(h→0)[3x² + 3xh + h²] = 3x².
- Q2. Differentiate f(x) = 4x³ − 2x² + 5x − 7. A: f'(x) = 12x² − 4x + 5.
- Q3. State the definition of the derivative of f(x) as a limit. A: f'(x) = lim(h→0) [f(x+h) − f(x)] / h.


### Topic 9: Differential Calculus — Applications (Tangents, Second Derivative, Curve Sketching, Optimisation)
Sections: Equations of tangents | The second derivative | Sketching cubic graphs (turning points, points of inflection) | Optimisation and rate of change problems

Key Points — The gradient of the tangent to a curve y = f(x) at x = a is f'(a); the equation of the tangent line is y − f(a) = f'(a)(x − a). - Turning points (local maxima/minima) occur where f'(x) = 0; to classify them, use the sign of f'(x) either side of the point, or use the second derivative: f''(x) < 0 indicates a local maximum, f''(x) > 0 indicates a local minimum. - A point of inflection occurs where f''(x) = 0 and the concavity of the curve changes. - To sketch a cubic: find the y-intercept (f(0)), the x-intercepts (factorise/solve f(x)=0), the turning points (solve f'(x)=0), and use these together with the shape of a cubic (determined by the sign of the leading coefficient) to draw the graph. - Optimisation problems (maximising area/volume/profit, minimising cost/material) generally involve writing a quantity as a function of one variable using given constraints, differentiating, setting the derivative to zero, and checking it gives a maximum or minimum using the second derivative or a sign check.

Sample revision Q&A:
- Q1. Find the equation of the tangent to y = x² − 3x + 2 at x = 4. A: f(4) = 16−12+2 = 6. f'(x) = 2x−3, so f'(4) = 5. Tangent: y − 6 = 5(x − 4) → y = 5x − 14.
- Q2. For f(x) = x³ − 3x² − 9x + 5, find the coordinates of the turning points and classify each. A: f'(x) = 3x² − 6x − 9 = 3(x²−2x−3) = 3(x−3)(x+1); turning points at x=3 and x=−1. f''(x) = 6x−6. At x=3, f''=12>0 → local minimum, f(3)=27−27−27+5=−22, so (3,−22). At x=−1, f''=−12<0 → local maximum, f(−1)=−1−3+9+5=10, so (−1,10).
- Q3. A farmer has 200 m of fencing to enclose a rectangular field against an existing wall (so only 3 sides need fencing). Set up an expression for the area in terms of one variable and find the maximum possible area. A: Let the width perpendicular to the wall be x; the length parallel to the wall is (200−2x). Area A(x) = x(200−2x) = 200x − 2x². A'(x) = 200 − 4x = 0 → x = 50. A''(x) = −4 < 0, confirming a maximum. Maximum area = 50 × (200−100) = 50 × 100 = 5000 m².


### Topic 10: Analytical Geometry
Sections: Distance, gradient, and midpoint formulae | Equation of a straight line | Parallel and perpendicular lines | Equation of a circle

Key Points — Distance between two points (x₁,y₁) and (x₂,y₂): d = √[(x₂−x₁)² + (y₂−y₁)²]. Midpoint: M = ((x₁+x₂)/2, (y₁+y₂)/2). Gradient: m = (y₂−y₁)/(x₂−x₁). - Equation of a straight line: y = mx + c (gradient-intercept form), or y − y₁ = m(x − x₁) (point-gradient form). - Parallel lines have equal gradients (m₁ = m₂); perpendicular lines have gradients that multiply to −1 (m₁ × m₂ = −1). - The equation of a circle with centre (a,b) and radius r is (x−a)² + (y−b)² = r²; a circle centred at the origin has equation x² + y² = r². - The gradient of a tangent to a circle at a given point is perpendicular to the radius drawn to that point.

Sample revision Q&A:
- Q1. Find the equation of the line through (2,3) and (6,11). A: m = (11−3)/(6−2) = 8/4 = 2. Using point-gradient form: y−3 = 2(x−2) → y = 2x − 1.
- Q2. Determine the equation of a circle with centre (−1, 4) and radius 5. A: (x−(−1))² + (y−4)² = 5² → (x+1)² + (y−4)² = 25.
- Q3. Line 1 has gradient 3/4. Find the gradient of a line perpendicular to it. A: Perpendicular gradients multiply to −1: (3/4) × m = −1 → m = −4/3.


### Topic 11: Euclidean Geometry
Sections: Circle theorems | Similarity and congruency of triangles | Proportionality theorems | Proofs involving parallel lines, tangents, and cyclic quadrilaterals

Key Points — Key circle theorems: the angle at the centre is twice the angle at the circumference subtended by the same arc; angles subtended by the same arc/chord in the same segment are equal; the angle in a semicircle is 90°; opposite angles of a cyclic quadrilateral are supplementary (sum to 180°); a tangent to a circle is perpendicular to the radius at the point of contact; the tangent-chord angle equals the angle in the alternate segment. - Two triangles are similar if their corresponding angles are equal (AA is sufficient, since the third angle is then automatically equal) — corresponding sides are then in the same ratio. - Two triangles are congruent if they match exactly in shape and size — common tests are SSS, SAS, AAS/ASA, and RHS (right angle, hypotenuse, side). - The proportionality (mid-point/intercept) theorem: a line drawn parallel to one side of a triangle divides the other two sides proportionally.

Sample revision Q&A:
- Q1. State the theorem relating the angle at the centre of a circle to the angle at the circumference, standing on the same arc. A: The angle subtended at the centre of a circle by an arc is twice the angle subtended at the circumference by the same arc.
- Q2. State the two conditions needed to prove two triangles are similar. A: It is sufficient to show that two pairs of corresponding angles are equal (AA); since angles in a triangle sum to 180°, the third pair of angles will automatically also be equal, making the triangles similar with corresponding sides in the same ratio.
- Q3. In a cyclic quadrilateral ABCD, angle A = 110°. Find angle C. A: Opposite angles of a cyclic quadrilateral are supplementary, so angle C = 180° − 110° = 70°.


### Topic 12: Statistics — Data Handling, Measures and Regression
Sections: Measures of central tendency and spread | Box-and-whisker plots and outliers | Ogives (cumulative frequency curves) | Scatter plots and linear regression | Correlation

Key Points — Measures of central tendency: mean (average), median (middle value of ordered data), mode (most frequent value); measures of spread: range, interquartile range (IQR = Q3 − Q1), variance and standard deviation (which measure how far data typically lies from the mean). - A box-and-whisker plot displays the five-number summary (minimum, Q1, median, Q3, maximum); an outlier is often defined as a value more than 1.5×IQR beyond Q1 or Q3. - An ogive (cumulative frequency curve) is used to estimate the median and quartiles graphically for grouped data. - A scatter plot shows the relationship between two variables; the correlation coefficient r (between −1 and 1) measures the strength and direction of a linear relationship (r close to +1 or −1 indicates strong correlation; r close to 0 indicates weak/no linear correlation). - The line of best fit (least squares regression line) has the form y = A + Bx, and can be used to make predictions within the range of the data (interpolation is more reliable than extrapolation beyond the data range).

Sample revision Q&A:
- Q1. A data set has Q1 = 12 and Q3 = 24. Calculate the interquartile range, and state the upper bound for identifying outliers. A: IQR = Q3 − Q1 = 24 − 12 = 12. Upper outlier bound = Q3 + 1.5×IQR = 24 + 18 = 42.
- Q2. Explain what a correlation coefficient close to r = −0.9 indicates about a scatter plot. A: It indicates a strong negative linear correlation — as one variable increases, the other tends to decrease, and the data points lie close to a downward-sloping straight line.
- Q3. Distinguish between interpolation and extrapolation when using a regression line to make predictions, and state which is more reliable. A: Interpolation is predicting a y-value for an x-value within the range of the original data; extrapolation is predicting for an x-value outside that range. Interpolation is generally more reliable, since extrapolation assumes the same linear trend continues beyond the observed data, which may not be true.


### Topic 13: Probability
Sections: Basic probability rules | Venn diagrams | Mutually exclusive and independent events | Addition and multiplication rules | Tree diagrams | Contingency tables | Counting principles (permutations/combinations, fundamental counting principle)

Key Points — Probability of an event A: P(A) = number of favourable outcomes / total number of possible outcomes, with 0 ≤ P(A) ≤ 1. - Complementary events: P(A) + P(not A) = 1. - Addition rule (for any two events): P(A or B) = P(A) + P(B) − P(A and B); if A and B are mutually exclusive (cannot both happen), P(A and B) = 0, so P(A or B) = P(A) + P(B). - Two events are independent if the occurrence of one does not affect the probability of the other: P(A and B) = P(A) × P(B). - Tree diagrams help calculate probabilities for sequences of events (multiply along branches for "and", add different branches for "or"); a contingency (two-way) table organises data by two categorical variables to calculate joint/conditional probabilities. - The fundamental counting principle: if one task can be done in m ways and a second (independent) task in n ways, both together can be done in m×n ways; this underlies permutations (order matters, nPr = n!/(n−r)!) and combinations (order doesn't matter, nCr = n!/[r!(n−r)!]).

Sample revision Q&A:
- Q1. A die is rolled once. Find the probability of rolling an even number or a number greater than 4. A: Even = {2,4,6}, >4 = {5,6}. Union = {2,4,5,6}, so P = 4/6 = 2/3. (Using the addition rule: P(even)+P(>4)−P(both) = 3/6+2/6−1/6 = 4/6.)
- Q2. Explain the difference between mutually exclusive events and independent events. A: Mutually exclusive events cannot occur at the same time (P(A and B) = 0), e.g. rolling a 2 and rolling a 5 on the same die roll. Independent events can both occur, and the occurrence of one does not change the probability of the other (P(A and B) = P(A)×P(B)), e.g. rolling a die and tossing a coin.
- Q3. In how many ways can 4 people be arranged in a row from a group of 7? A: This is a permutation (order matters): 7P4 = 7!/(7−4)! = 7×6×5×4 = 840.
