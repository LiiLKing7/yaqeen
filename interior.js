// RoundedBoxGeometry from Three.js (see THREE-LICENSE.txt)
const buildHome=(function(T){
const {BoxGeometry,Vector3}=T;
const _tempNormal = new Vector3();

function getUv( faceDirVector, normal, uvAxis, projectionAxis, radius, sideLength ) {

	const totArcLength = 2 * Math.PI * radius / 4;

	// length of the planes between the arcs on each axis
	const centerLength = Math.max( sideLength - 2 * radius, 0 );
	const halfArc = Math.PI / 4;

	// Get the vector projected onto the Y plane
	_tempNormal.copy( normal );
	_tempNormal[ projectionAxis ] = 0;
	_tempNormal.normalize();

	// total amount of UV space alloted to a single arc
	const arcUvRatio = 0.5 * totArcLength / ( totArcLength + centerLength );

	// the distance along one arc the point is at
	const arcAngleRatio = 1.0 - ( _tempNormal.angleTo( faceDirVector ) / halfArc );

	if ( Math.sign( _tempNormal[ uvAxis ] ) === 1 ) {

		return arcAngleRatio * arcUvRatio;

	} else {

		// total amount of UV space alloted to the plane between the arcs
		const lenUv = centerLength / ( totArcLength + centerLength );
		return lenUv + arcUvRatio + arcUvRatio * ( 1.0 - arcAngleRatio );

	}

}

class RoundedBoxGeometry extends BoxGeometry {

	constructor( width = 1, height = 1, depth = 1, segments = 2, radius = 0.1 ) {

		// ensure segments is odd so we have a plane connecting the rounded corners
		segments = segments * 2 + 1;

		// ensure radius isn't bigger than shortest side
		radius = Math.min( width / 2, height / 2, depth / 2, radius );

		super( 1, 1, 1, segments, segments, segments );

		// if we just have one segment we're the same as a regular box
		if ( segments === 1 ) return;

		const geometry2 = this.toNonIndexed();

		this.index = null;
		this.attributes.position = geometry2.attributes.position;
		this.attributes.normal = geometry2.attributes.normal;
		this.attributes.uv = geometry2.attributes.uv;

		//

		const position = new Vector3();
		const normal = new Vector3();

		const box = new Vector3( width, height, depth ).divideScalar( 2 ).subScalar( radius );

		const positions = this.attributes.position.array;
		const normals = this.attributes.normal.array;
		const uvs = this.attributes.uv.array;

		const faceTris = positions.length / 6;
		const faceDirVector = new Vector3();
		const halfSegmentSize = 0.5 / segments;

		for ( let i = 0, j = 0; i < positions.length; i += 3, j += 2 ) {

			position.fromArray( positions, i );
			normal.copy( position );
			normal.x -= Math.sign( normal.x ) * halfSegmentSize;
			normal.y -= Math.sign( normal.y ) * halfSegmentSize;
			normal.z -= Math.sign( normal.z ) * halfSegmentSize;
			normal.normalize();

			positions[ i + 0 ] = box.x * Math.sign( position.x ) + normal.x * radius;
			positions[ i + 1 ] = box.y * Math.sign( position.y ) + normal.y * radius;
			positions[ i + 2 ] = box.z * Math.sign( position.z ) + normal.z * radius;

			normals[ i + 0 ] = normal.x;
			normals[ i + 1 ] = normal.y;
			normals[ i + 2 ] = normal.z;

			const side = Math.floor( i / faceTris );

			switch ( side ) {

				case 0: // right

					// generate UVs along Z then Y
					faceDirVector.set( 1, 0, 0 );
					uvs[ j + 0 ] = getUv( faceDirVector, normal, 'z', 'y', radius, depth );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'y', 'z', radius, height );
					break;

				case 1: // left

					// generate UVs along Z then Y
					faceDirVector.set( - 1, 0, 0 );
					uvs[ j + 0 ] = 1.0 - getUv( faceDirVector, normal, 'z', 'y', radius, depth );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'y', 'z', radius, height );
					break;

				case 2: // top

					// generate UVs along X then Z
					faceDirVector.set( 0, 1, 0 );
					uvs[ j + 0 ] = 1.0 - getUv( faceDirVector, normal, 'x', 'z', radius, width );
					uvs[ j + 1 ] = getUv( faceDirVector, normal, 'z', 'x', radius, depth );
					break;

				case 3: // bottom

					// generate UVs along X then Z
					faceDirVector.set( 0, - 1, 0 );
					uvs[ j + 0 ] = 1.0 - getUv( faceDirVector, normal, 'x', 'z', radius, width );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'z', 'x', radius, depth );
					break;

				case 4: // front

					// generate UVs along X then Y
					faceDirVector.set( 0, 0, 1 );
					uvs[ j + 0 ] = 1.0 - getUv( faceDirVector, normal, 'x', 'y', radius, width );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'y', 'x', radius, height );
					break;

				case 5: // back

					// generate UVs along X then Y
					faceDirVector.set( 0, 0, - 1 );
					uvs[ j + 0 ] = getUv( faceDirVector, normal, 'x', 'y', radius, width );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'y', 'x', radius, height );
					break;

			}

		}

	}

}

return function buildHome(id,n,area,cut,maps=[]){
 const group=new T.Group(),views={},mats=new Map()
 const w=Math.sqrt(area*1.26),d=area/w,L=-w/2,R=w/2,B=-d/2,F=d/2,S=n===1?R:L+w*.55
 const wall=0xf4e9d9,white=0xfffbf4,black=0x252326,brass=0xca9859,
 oak=[0xb48d75,0],wood=[0xdab795,0],stone=[0xfffefe,1],cream=[0xfffbf5,2],
 teal=[0x536860,2],accent=teal,
 rug=[0xfffdfa,3],velvet=id===0?cream:teal
 function add(g,x,y,z,col){
   let [color,tex]=Array.isArray(col)?col:[col,-1],key=color+':'+tex
   if(!mats.has(key)){
     const material=new T.MeshStandardMaterial({color,map:maps[tex]||null,roughness:tex===2?.94:.58,metalness:col===brass?.52:0})
     material.userData={tex,color};mats.set(key,material)
   }
   const obj=new T.Mesh(g,mats.get(key));obj.position.set(x,y,z)
   obj.castShadow=true;obj.receiveShadow=true;group.add(obj);return obj
 }
 function box(x,y,z,a,h,b,c,r=0){
   return add(r?new RoundedBoxGeometry(a,h,b,r>.04?4:2,r):new T.BoxGeometry(a,h,b),x,y+h/2,z,c)
 }
 function cyl(x,y,z,r,h,c,top=r){
   return add(new T.CylinderGeometry(top,r,h,40),x,y+h/2,z,c)
 }
 function ball(x,y,z,a,h,b,c){
   const g=new T.SphereGeometry(1,20,14);g.scale(a,h,b);return add(g,x,y,z,c)
 }
 function vase(x,y,z,k=1){
   ball(x,y+.13*k,z,.122*k,.14*k,.122*k,stone);cyl(x,y+.19*k,z,.08*k,.12*k,stone,.05*k)
   for(let j=0;j<11;j++){
     const a=2.4*j,s=.12*k*Math.sin(a),t=.12*k*Math.cos(a)
     const o=ball(x+s,y+(.37+.022*j)*k,z+t,.056*k,.174*k,.02*k,[0x50633d,0x748056,0x364933][j%3])
     o.rotation.order='YXZ';o.rotation.y=a;o.rotation.x=.82
   }
 }
 function lamp(x,y,z){
   cyl(x,y,z,.105,.025,brass);cyl(x,y,z,.015,.285,brass)
   cyl(x,y+.274,z,.181,.185,0xffe9bb,.11);ball(x,y+.262,z,.06,.044,.06,white)
 }
 function pic(x,z,y,u,v){
   box(x,y,z,u,v,.05,oak)
   box(x,y+.035,z+(z>0?-.026:.026),u-.07,v-.07,.01,white)
   box(x,y+.104,z+(z>0?-.036:.036),u-.21,v-.21,.01,rug)
 }
 function windowSide(x,z,width,dir){
   box(x,.5,z,.038,2.05,width,maps[4]?[0xffffff,4]:0xcfe2e8)
   for(let k=-1;k<=1;k++)box(x+dir*.035,.5,z+k*width*.49,.052,2.05,.045,black)
   for(let k of [.5,2.18,2.55])box(x+dir*.035,k,z,.05,.047,width,black)
   for(let j of [-1,1])for(let k=0;k<5;k++)
     cyl(x+dir*(.106+.037*(k%2)),.017,z+j*(width/2+.12-k*.076),.06,2.68,cream,.048)
 }
 const view=(key,x,y,z,a,h,b,fov=58)=>views[key]=[x,y,z,a,h,b,fov]
 box(0,-.2,0,w+.14,.16,d+.14,0x68594f)
 const rows=Math.ceil(d/.19)
 for(let j=0;j<rows;j++){
   const row=box(0,-.04,B+(j+.5)*d/rows,w,.04,d/rows-.002,[[0xd5b89d,0],[0xc8a584,0],[0xd1b69d,0]][j%3])
   let uv=row.geometry.attributes.uv
   for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k),uv.getY(k)*.12+(j%8)*.12)
 }
 function partition(x,z,a,b,h=.95,c=wall){
   box(x,0,z,a,cut?h:2.85,b,c)
   box(x,.001,z,a+.026,.085,b+.026,white)
 }
 partition(0,B,w,.13,1.38);partition(L,0,.13,d);partition(R,0,.13,d)
 const door=n===3?L+2.45:R-3
 partition((door+L)/2,F,door-L,.13,.46)
 partition((R+door+.88)/2,F,R-door-.88,.13,.46)
 if(!cut){box(door+.44,0,F,.88,2.85,.11,oak);box(door+.2,1,F-.079,.184,.034,.057,black,.012);box(0,2.85,0,w,.06,d,white)}
 const kx=L+1.64,kz=B+.48
 for(let j=0;j<5;j++){
   const x=kx+(j-2)*.612
   box(x,.085,kz,.605,.763,.664,j===4?black:wood,.012)
   box(x,.73,kz+.34,.29,.018,.031,brass,.007)
   if(!cut){
     box(x,1.54,B+.255,.606,1.12,.39,0xc7bba7,.009)
     box(x,1.52,B+.41,.595,.014,.03,0xffdc98)
   }
 }
 box(kx,.847,kz,3.12,.064,.72,stone,.016)
 box(kx,.91,B+.081,3.11,.662,.04,stone)
 box(kx-.69,.91,kz,.68,.012,.43,black,.006)
 cyl(kx-.69,.92,B+.235,.019,.34,brass)
 box(kx-.69,1.235,B+.35,.034,.034,.26,brass,.015)
 box(kx+1.14,.91,kz,.63,.023,.51,black,.009)
 for(let j of [-1,1])for(let q of [-1,1])cyl(kx+1.14+j*.154,.935,kz+q*.119,.092,.007,0x464643)
 vase(kx+.2,.918,kz,.72)
 const bar=B+2.06
 box(kx,.91,bar,1.98,.08,.76,wood,.021)
 for(let j of [-1,1]){
   box(kx+j*.95,0,bar,.075,.916,.76,wood,.018)
   let x=kx+j*.455
   cyl(x,.63,bar+.5,.215,.09,cream)
   for(let u of [-1,1])for(let v of [-1,1])cyl(x+u*.13,0,bar+.5+v*.13,.021,.65,oak)
   box(x,.22,bar+.63,.28,.025,.026,brass)
   if(!cut){cyl(x,1.89,bar,.008,.96,black);cyl(x,1.72,bar,.205,.205,brass,.05)}
 }
 vase(kx+.56,.99,bar,.67)
 view(2,kx+1.48,1.44,B+4.28,kx,1.23,B+1.1,54)
 function bed(x,z,b,kids=false){
   box(x,.09,z,b,.31,2.06,oak,.073)
   box(x,.37,z,b,.26,2,cream,.107)
   for(let i=0;i<5;i++)box(x+b*(i-2)/5,.17,z-1.04,b/5-.005,1.09,.17,kids?accent:cream,.07)
   box(x,.54,z+.23,b+.085,.206,1.64,cream,.093)
   box(x,.68,z+.49,b+.097,.11,.91,kids?accent:n===1?teal:accent,.048)
   for(let j=0;j<7;j++)box(x,.781,z+.1+j*.028,b+.05,.008,.009,cream)
   for(let j of kids?[0]:[-1,1]){
     const px=x+j*b*.232
     box(px,.62,z-.742,b*(kids?.78:.45),.446,.22,white,.108).rotation.x=-.28
     box(px,.636,z-.535,b*.366,.33,.19,accent,.088).rotation.x=-.2
   }
 }
 const bx=R-(n===1?1.54:(R-S)/2),bz=B+1.43
 bed(bx,bz,n===1?1.43:1.68)
 const tx=bx+ (n===1?1.05:1.2)
 box(tx,.065,bz-.71,.48,.486,.5,oak,.025);lamp(tx,.551,bz-.71)
 for(const h of [.205,.38]){
   box(tx,h,bz-.45,.428,.155,.018,oak,.008)
   ball(tx,h+.08,bz-.432,.024,.024,.024,brass)
 }
 if(cut){
   for(let [x,z,len,dr] of [[L+.08,F-1.76,2.06,1],[R-.08,B+2.21,1.77,-1]]){
     box(x,.39,z,.035,.57,len,0xa9c6d2)
     box(x+dr*.035,.374,z,.12,.038,len+.08,wood)
     for(let j of [-1,0,1]) box(x+dr*.03,.39,z+j*len*.49,.042,.59,.035,black)
   }
 }
 if(!cut){pic(bx,B+.093,1.44,1.12,1.04);windowSide(R-.08,B+2.21,1.77,-1)}
 if(n===1){
   for(let j=0;j<11;j++)box(R-2.6,0,B+.21+j*.125,.061,cut?1.35:2.85,.05,wood,.008)
   view(6,R-2.47,1.42,F-1.96,bx,1.04,B+1.14,66)
 }else{
   partition(S,B+d*.198,.12,d*.396)
   partition(S,F-.93,.12,1.86)
   if(n===3){
     partition((S+R)/2,0,R-S,.12)
     partition(S,.065,.12,.24)
   }
   view(0,S+.5,1.43,n===3?-.18:B+4.18,bx,1.03,B+1.08,60)
 }
 if(n===3){
   const x=(R+S)/2
   if(id===5){
     box(x,.734,.56,2.31,.067,.8,oak,.02)
     for(let q of [-1,1])box(x+q*.91,0,.56,.39,.75,.7,wood,.012)
     box(x,.8,.57,.59,.023,.39,black,.009);box(x,.82,.39,.59,.37,.024,black,.011)
     lamp(x-.78,.8,.5);vase(x+.78,.8,.6)
     cyl(x,0,1.44,.064,.45,brass);cyl(x,.433,1.44,.32,.122,cream)
     box(x,.53,1.71,.61,.55,.15,cream,.074)
     for(let j=0;j<12;j++)box(R-.34,.605, .32+j*.057,.25,.22+.06*(j%3),.052,[cream,black,oak][j%3]);for(let j=0;j<5;j++)box(R-.33,.17+j*.39,1.04,.44,.045,1.8,oak)
     if(!cut)windowSide(R-.09,2.86,1.3,-1)
     view(5,S+.71,1.49,F-.4,x,1,.65)
   }else{
     for(let j of [-1,1])bed(x+j*(R-S)*.273,1.36,.97,true)
     box(x,.03,.68,.59,.55,.53,wood,.035);lamp(x,.58,.68)
     box(x,.004,2.89,2.6,.018,1.48,rug)
     if(!cut){pic(x,.076,1.29,.81,1.04);windowSide(R-.08,1.83,1.8,-1)}
     view(3,x,1.27,F-.159,x,1,.91,67)
   }
 }
 const bath=n===3?S-1.86:R-1.92
 partition(bath+.93+(n===3?.39:0),F-1.9,n===3?1.08:1.86,.09,.83,stone)
 partition(bath,F-(n===3?.95:.515),.09,n===3?1.9:1.03,.83,stone)
 box(bath+.936,0,F-.978,1.79,.023,1.76,stone)
 box(bath+1.516,.26,F-.78,.48,.52,.99,oak,.021)
 box(bath+1.516,.78,F-.78,.528,.07,1.02,stone,.018)
 cyl(bath+1.487,.85,F-.79,.165,.12,white,.213)
 cyl(bath+1.69,.85,F-.81,.018,.24,brass)
 box(bath+1.733,1.05,F-.81,.048,cut?.32:1.02,.85,0x95a7a7,.023)
 box(bath+.526,.025,F-.58,.903,.068,.87,white,.023)
 cyl(bath+.46,.09,F-.178,.019,cut?1.19:2,brass)
 cyl(bath+.46,cut?1.28:2.09,F-.35,.15,.035,brass)
 vase(bath+1.5,.85,F-.43,.45);if(!cut){box(bath+.94,.015,F-.11,1.76,2.82,.035,stone);box(bath+1.79,.08,F-.95,.045,2.76,1.76,stone)}
 view(4,bath+.17,1.43,F-1.79,bath+1.09,1.15,F-.5,82)
 const x=L+1.31,z=F-1.25
 if(n>1)vase(S-.49,0,B+.59,1.75)
 box(x,.002,z,2.29,.018,2.08,rug)
 if(!cut)windowSide(L+.085,F-1.76,2.06,1)
 if([0,1,3,5].includes(id)){
   box(x,.086,z+.545,2.16,.284,.938,velvet,.105)
   for(let j of [-1,0,1]){
     box(x+j*.612,.31,z+.448,.61,.212,.734,velvet,.088)
     box(x+j*.61,.416,z+.868,.615,.556,.272,velvet,.125).rotation.x=.105
   }
   for(let j of [-1,1]){
     box(x+j*.986,.21,z+.55,.207,.553,.922,velvet,.101)
     box(x+j*.631,.511,z+.591,.452,.435,.191,j===1?cream:id===0?accent:[0xc17a48,2],.093).rotation.z=j*.19
   }
   if(id===0){
     box(x-.72,.097,z-.287,.716,.411,.85,velvet,.146)
     box(x-.97,.26,z-.24,.202,.515,.859,velvet,.095)
   }
   cyl(x+.165,.023,z-.45,.27,.327,oak,.229)
   cyl(x+.165,.35,z-.45,.467,.087,stone)
   vase(x+.08,.438,z-.45,.62)
   if(!cut)pic(x,F-.162,1.24,1.29,1.095)
   view(id===0?7:1,L+3.14,1.27,F-3.24,x,.87,F-.87,55)
 }
 if([4,7].includes(id)){
   let a=x
   const leather=0xb26837
   box(a,.171,z,.88,.345,.842,leather,.122)
   box(a,.415,z+.314,.86,.688,.236,leather,.111).rotation.x=.14
   for(let j of [-1,1])box(a+j*.397,.231,z,.152,.457,.85,leather,.074)
   box(a,.48,z+.094,.487,.419,.158,cream,.07).rotation.z=.15
   box(S-.262,.159,F-2.43,.411,.466,1.81,oak,.02)
   box(S-.16,.525,F-2.43,.034,.37,.13,black);box(S-.168,.85,F-2.43,.048,.889,1.59,black,.012)
   vase(S-.34,.63,F-1.79,.77)
   view(8,L+.36,1.32,F-3.46,(a+S-.28)/2,.769,F-1.55,66)
 }
 if(n===1){
   cyl(x,.012,z,.169,.755,brass);cyl(x,.763,z,.611,.062,wood)
   vase(x,.83,z,.59)
   for(let j of [-1,1]){
     cyl(x+j*.822,.015,z,.061,.432,oak);cyl(x+j*.822,.44,z,.24,.094,cream)
     box(x+j*1.022,.479,z,.098,.456,.439,wood,.048)
   }
 }
 group.updateMatrixWorld()
 return {group,views,w,d}
}
})(THREE)

